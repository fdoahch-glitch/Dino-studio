/* Pone el nombre, la versión y el icono en el programa. Uso: node marca.mjs programa.exe icono.ico versión */
import {readFileSync,writeFileSync} from 'fs';
import {NtExecutable,NtExecutableResource,Resource,Data} from 'resedit';
const [,,exe,ico,ver]=process.argv,pe=NtExecutable.from(readFileSync(exe),{ignoreCert:true}),res=NtExecutableResource.from(pe);
const grupo=Resource.IconGroupEntry.fromEntries(res.entries)[0];
Resource.IconGroupEntry.replaceIconsForResource(res.entries,grupo.id,grupo.lang,Data.IconFile.from(readFileSync(ico)).icons.map(i=>i.data));
const [a,b]=ver.split('.').map(Number);
for(const v of Resource.VersionInfo.fromEntries(res.entries)){v.setFileVersion(a,b,0,0);v.setProductVersion(a,b,0,0);for(const l of v.getAllLanguagesForStringValues())v.setStringValues(l,{ProductName:'Dino Studio',FileDescription:'Dino Studio',InternalName:'DinoStudio',OriginalFilename:'DinoStudio.exe',CompanyName:'Dino Studio'});v.outputToResourceEntries(res.entries)}
res.outputResource(pe);writeFileSync(exe,Buffer.from(pe.generate()));
