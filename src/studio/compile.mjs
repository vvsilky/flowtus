import {buildSync} from 'esbuild';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import messages from './tools/messages.cjs';

const root=fileURLToPath(new URL('.',import.meta.url));
const read=file=>readFileSync(root+file,'utf8');
function bundle(contents,flags={}){
  return buildSync({stdin:{contents,resolveDir:root},write:false,bundle:true,format:'iife',
    target:'es2020',define:{...messages.definitions,...flags},minify:true,charset:'utf8',legalComments:'inline'}).outputFiles[0].text;
}

export function shared(){
  return bundle(`
    import './context.js';
    import './source/entry.js';
    import {installDialog} from './features/booking/dialog';
    import {installNotes} from './features/booking/notes';
    flowChoice.installControls=()=>{
      ${read('source/controls.js')}
      installDialog();
      installNotes(flowChoice);
    };
  `);
}

export function pageScript(page){
  const html=read('../pages/en/'+page+'.html');
  const imports=['edition','adapt','experiences','journey','system','actions','motion'];
  const plans=['costs','packages','index','services'].includes(page);
  return bundle([
    plans ? "import './source/plans.js'" : '',
    read('source/site.js'),
    "import './features/ui/mount.js';import './source/examples.js'",
    ...imports.map(f=>"import './"+f+".js'"),
    page==='products' ? "import './gift.js'" : ''
  ].join('\n;\n'),{
    FLOW_PAGE:JSON.stringify(page),
    FLOW_LETTER:String(html.includes('data-scenario')),
    FLOW_DEMOS:String(html.includes('data-open-site'))
  });
}
