// Pestañas
function showTab(tab){
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  event.currentTarget.classList.add('active');
}

// Previsualización de archivos
['blockTexture','itemTexture','mobModel','guiImage','armorTexture'].forEach(id=>{
  const input = document.getElementById(id);
  if(input){
    input.addEventListener('change', e=>{
      const file = e.target.files[0];
      if(file) document.getElementById(id+'Preview').src = URL.createObjectURL(file);
    });
  }
});

// Limpiar archivos
function clearFile(id){
  const input = document.getElementById(id);
  input.value = "";
  const preview = document.getElementById(id+'Preview');
  if(preview) preview.src = "";
}

// Generar Bloque
function generateBlock(){
  const block = {
    type:"block",
    name:document.getElementById('blockName').value.trim(),
    color:document.getElementById('blockColor').value,
    hardness:parseFloat(document.getElementById('blockHardness').value),
    resistance:parseFloat(document.getElementById('blockResistance').value),
    texture:document.getElementById('blockTexture').files[0]?.name || ""
  };
  document.getElementById('blockOutput').value = JSON.stringify(block,null,2);
}

// Generar Item
function generateItem(){
  const item = {
    type:"item",
    name:document.getElementById('itemName').value.trim(),
    damage:parseInt(document.getElementById('itemDamage').value),
    stack:parseInt(document.getElementById('itemStack').value),
    texture:document.getElementById('itemTexture').files[0]?.name || ""
  };
  document.getElementById('itemOutput').value = JSON.stringify(item,null,2);
}

// Generar Mob
function generateMob(){
  const mob = {
    type:"mob",
    name:document.getElementById('mobName').value.trim(),
    model:document.getElementById('mobModel').files[0]?.name || ""
  };
  document.getElementById('mobOutput').value = JSON.stringify(mob,null,2);
}

// Generar GUI
function generateGUI(){
  const gui = {
    type:"gui",
    name:document.getElementById('guiName').value.trim(),
    image:document.getElementById('guiImage').files[0]?.name || ""
  };
  document.getElementById('guiOutput').value = JSON.stringify(gui,null,2);
}

// Generar Comando
function generateCommand(){
  const command = {
    type:"command",
    name:document.getElementById('commandName').value.trim(),
    code:document.getElementById('commandCode').value
  };
  document.getElementById('commandOutput').value = JSON.stringify(command,null,2);
}

// Generar Armadura
function generateArmor(){
  const armor = {
    type:"armor",
    name:document.getElementById('armorName').value.trim(),
    slot:document.getElementById('armorType').value,
    texture:document.getElementById('armorTexture').files[0]?.name || ""
  };
  document.getElementById('armorOutput').value = JSON.stringify(armor,null,2);
}

// Exportación modular
async function exportMod() {
  const zip = new JSZip();
  const sections = [
    ['blocks.json','blockOutput','blockTexture'],
    ['items.json','itemOutput','itemTexture'],
    ['mobs.json','mobOutput','mobModel'],
    ['gui.json','guiOutput','guiImage'],
    ['commands.json','commandOutput',''],
    ['armors.json','armorOutput','armorTexture']
  ];

  let anyFile=false;

  for(const [fileName, textareaId, fileInputId] of sections){
    const text = document.getElementById(textareaId).value.trim();
    if(text){
      zip.file(fileName,text);
      anyFile=true;
    }
    if(fileInputId){
      const f = document.getElementById(fileInputId).files[0];
      if(f) zip.file(f.name,f);
    }
  }

  if(!anyFile){
    alert("No hay archivos generados. Crea al menos un bloque, item, mob, GUI, comando o armadura.");
    return;
  }

  // Metadata
  const metadata = {
    mcVersion: document.getElementById('mcVersion').value,
    modLoader: document.getElementById('modLoader').value
  };
  zip.file("metadata.json", JSON.stringify(metadata,null,2));

  const blob = await zip.generateAsync({type:"blob"});
  const url = URL.createObjectURL(blob);

  // Nueva pestaña con enlace de descarga
  const newTab = window.open();
  newTab.document.write(`
    <html>
      <head>
        <title>Descargar Mod</title>
        <style>
          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #e6f2ff; }
          a { display:inline-block; padding:20px; background:#1e3a5f; color:white; font-size:1.5em; text-decoration:none; border-radius:10px; margin-top:50px; }
          a:hover { background:#3a6ea5; }
        </style>
      </head>
      <body>
        <h1>Tu Mod está listo</h1>
        <a href="${url}" download="mod_export.zip">Descargar Mod</a>
        <p>Si estás en iOS, toca el enlace y luego "Compartir → Guardar en Archivos".</p>
      </body>
    </html>
  `);
} 