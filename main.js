const javaCode = document.getElementById("javaCode");
const pythonCode = document.getElementById("pythonCode");
const mensaje = document.getElementById("mensaje");

const traducirCodigo = (codigo) => {
  let r = codigo;

  // Variables
  r = r.replace(/int\s+(\w+)\s*=\s*(.*);/g, "$1 = $2");
  r = r.replace(/double\s+(\w+)\s*=\s*(.*);/g, "$1 = $2");
  r = r.replace(/boolean\s+(\w+)\s*=\s*(.*);/g, "$1 = $2");
  r = r.replace(/String\s+(\w+)\s*=\s*\"(.*)\";/g, "$1 = \"$2\"");

  // Print
  r = r.replace(/System.out.println\((.*)\);/g, "print($1)");

  // IF / ELSE
  r = r.replace(/if\s*\((.*)\)\s*\{/g, "if $1:");
  r = r.replace(/else\s*\{/g, "else:");

  // FOR
  r = r.replace(
    /for\s*\(int\s+(\w+)\s*=\s*(\d+);\s*\1\s*<\s*(\w+);\s*\1\+\+\)\s*\{/g,
    "for $1 in range($2, $3):"
  );

  // WHILE
  r = r.replace(/while\s*\((.*)\)\s*\{/g, "while $1:");

  // Incremento
  r = r.replace(/(\w+)\+\+/g, "$1 += 1");

  // Quitar llaves
  r = r.replace(/\}/g, "");

  return r;
};

// Traducir
document.getElementById("traducir").addEventListener("click", () => {
  if (javaCode.value.trim() === "") {
    mensaje.textContent = "Ingrese código Java";
    pythonCode.value = "";
    return;
  }
  mensaje.textContent = "";
  pythonCode.value = traducirCodigo(javaCode.value);
});

// Limpiar
document.getElementById("limpiar").addEventListener("click", () => {
  javaCode.value = "";
  pythonCode.value = "";
  mensaje.textContent = "";
});

// Copiar
document.getElementById("copiar").addEventListener("click", () => {
  if (pythonCode.value.trim() === "") {
    mensaje.textContent = "No hay código para copiar";
    return;
  }
  navigator.clipboard.writeText(pythonCode.value);
  mensaje.textContent = "Código Python copiado";
});
