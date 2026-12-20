import {resolve} from 'node:path';
import {createStageServer} from './http.mjs';
const {server,stage}=createStageServer({password:process.env.BANCA_TEST_PASSWORD,previewOrigin:process.env.BANCA_TEST_PREVIEW_ORIGIN,dbPath:resolve(process.env.BANCA_TEST_DB??'.testdata/banca.sqlite')});
const i=process.argv.indexOf('--port');
const port=Number(i>=0?process.argv[i+1]:process.env.PORT??4178);
const host=process.env.HOST??'0.0.0.0';
server.listen(port,host,()=>console.log('BANCA: http://'+host+':'+server.address().port));
for(const ev of ['SIGINT','SIGTERM'])process.once(ev,()=>server.close(()=>{stage.close();process.exit(0);}));
