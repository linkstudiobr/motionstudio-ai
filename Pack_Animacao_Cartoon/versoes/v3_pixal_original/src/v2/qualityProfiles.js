// Valores em fração da altura; marcados na imagem em T-pose e conferidos em perfil.
// A roupa não determina a virilha nem o centro de rotação do joelho.
export const QUALITY_PROFILES = {
  rafa: {
    crotch:.350,
    hip:.495, knee:.275, ankle:.052, legX:.065, armY:.728, shoulderX:.105, elbowX:.245, wristX:.374,
    neck:.794, head:.819, chest:.703, z:-.027, armZ:-.030, hand:.108,
    colors:{skin:'#e6ad89',hair:'#372820',coat:'#9e5b36',shirt:'#eae4d4',pants:'#555941',shoe:'#4b3830'},
  },
  lua: {
    crotch:.465,
    hip:.513, knee:.284, ankle:.056, legX:.064, armY:.741, shoulderX:.093, elbowX:.228, wristX:.352,
    neck:.788, head:.813, chest:.715, z:-.023, armZ:-.017, hand:.100,
    colors:{skin:'#e9b08c',hair:'#27272a',coat:'#e8b83f',shirt:'#2c405b',pants:'#c96857',shoe:'#eae6dd'},
    rebuildPants:true,
  },
  beto: {
    crotch:.205,
    hip:.365, knee:.205, ankle:.063, legX:.081, armY:.596, shoulderX:.164, elbowX:.294, wristX:.415,
    neck:.680, head:.703, chest:.578, z:-.027, armZ:-.046, hand:.120,
    colors:{skin:'#edb38f',hair:'#2b2729',vest:'#4e7f9f',shirt:'#efebe2',tie:'#2c3543',pants:'#62636a',shoe:'#2b2a30',bag:'#86553c'},
  },
  cida: {
    crotch:.420,skirt:true,
    hip:.480, knee:.285, ankle:.062, legX:.060, armY:.647, shoulderX:.128, elbowX:.240, wristX:.351,
    neck:.722, head:.745, chest:.623, z:.007, armZ:.005, hand:.104,
    colors:{skin:'#eab494',hair:'#b9b4ce',coat:'#ac90bf',shirt:'#eee8d5',skirt:'#447f7b',shoe:'#774d3b',glasses:'#c89e56'},
  },
  kai: {
    crotch:.420,longCoat:true,
    hip:.535, knee:.292, ankle:.040, legX:.041, armY:.763, shoulderX:.080, elbowX:.220, wristX:.367,
    neck:.845, head:.866, chest:.743, z:-.009, armZ:-.014, hand:.100,
    colors:{skin:'#e8b294',hair:'#29272c',coat:'#28292e',shirt:'#d7d3ca',pants:'#353741',shoe:'#eee9e1',hat:'#813039'},
  },
};
