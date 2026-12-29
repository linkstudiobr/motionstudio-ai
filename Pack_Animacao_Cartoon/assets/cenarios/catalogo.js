import * as THREE from 'three';
import './importados/scenery/houses.js';
import './importados/scenery/buildings.js';
import './importados/scenery/trees.js';
import './importados/scenery/roads.js';
import './importados/scenery/vehicles.js';
import './importados/scenery/props.js';
import './novos/interiores.js';
import {SCENERY,makeScenery} from './importados/scenery/kit.js';

export const IMPORTED=['casa_simples','casa_colonial','sobrado','casa_moderna','predio_apartamentos','arranha_ceu','loja','galpao','ponte_viga','arvore_redonda','arvore_frutifera','arvore_pinheiro','palmeira','arbusto','rua_reta','cruzamento','chao','campo_futebol','carro_sedan','carro_hatch','onibus','cone','barreira','escada','poste_luz','semaforo','placa_pare','banco','cerca','muro','hidrante','lixeira','caixa_madeira','bueiro'];
export const NEW=['sofa','poltrona','mesa_centro','mesa_jantar','cadeira','tapete','estante','luminaria_piso','vaso_planta','quadro_parede','janela','porta','cama','criado_mudo','armario','escrivaninha','carteira_escolar','cadeira_escolar','quadro_escolar','relogio','livros','mochila','tv_console','cerca_escola','ponto_onibus','escola','modulo_sala'];
export const CATEGORIES={casas:'Casas',predios:'Prédios',arvores:'Natureza',ruas:'Terreno e ruas',veiculos:'Veículos',objetos:'Objetos urbanos',interiores:'Móveis',decoracao:'Decoração',arquitetura:'Arquitetura',escola:'Sala de aula',cidade:'Cidade'};
export const LIBRARY=[...IMPORTED,...NEW].map(id=>({id,label:SCENERY[id].label,category:SCENERY[id].category,description:SCENERY[id].description,params:SCENERY[id].params,variants:SCENERY[id].variants,origin:IMPORTED.includes(id)?'reaproveitado':'novo',thumbnail:`/assets/cenarios/miniaturas/${id}.png`}));
export function makeAsset(id,params={}){
 const def=LIBRARY.find(x=>x.id===id);if(!def)throw Error('Asset não pertence ao catálogo curado: '+id);
 const content=makeScenery(id,params),root=new THREE.Group();root.name=def.label;root.add(content);
 const bounds=new THREE.Box3().setFromObject(content);
 if(!['chao','rua_reta','cruzamento','campo_futebol','modulo_sala'].includes(id))content.position.y-=bounds.min.y;
 root.userData.asset={id,params,label:def.label,origin:def.origin};return root;
}
