const commonErrors = [
  {
    keyword: 'Cannot read properties of undefined',
    meaning: 'Estas intentando leer una propiedad de una variable que tiene el valor undefined.',
    commonCauses: [
      'La variable no fue inicializada.',
      'Un objeto no tiene la propiedad que esperabas.',
      'Estas accediendo a datos antes de que existan.'
    ],
    fixes: [
      'Revisa que la variable tenga un valor antes de usarla.',
      'Usa condicionales para validar si el objeto existe.',
      'Usa optional chaining, por ejemplo user?.name.'
    ],
    example: {
      wrong: 'const name = user.name;',
      correct: 'const name = user?.name || "Guest";'
    }
  },
  {
    keyword: 'is not a function',
    meaning: 'Estas intentando ejecutar algo como funcion, pero ese valor no es una funcion.',
    commonCauses: [
      'El nombre de la funcion esta mal escrito.',
      'La variable contiene otro tipo de dato.',
      'El metodo no existe en ese objeto.'
    ],
    fixes: [
      'Verifica el nombre de la funcion o metodo.',
      'Usa console.log para revisar que tipo de dato tienes.',
      'Confirma que el objeto tenga ese metodo antes de llamarlo.'
    ],
    example: {
      wrong: 'name.toUppercase();',
      correct: 'name.toUpperCase();'
    }
  },
  {
    keyword: 'ReferenceError',
    meaning: 'JavaScript no encuentra una variable o funcion que estas intentando usar.',
    commonCauses: [
      'La variable no fue declarada.',
      'Hay un error de escritura en el nombre.',
      'La variable esta fuera del alcance donde la usas.'
    ],
    fixes: [
      'Declara la variable antes de usarla.',
      'Revisa mayusculas, minusculas y errores de escritura.',
      'Verifica el scope de la variable.'
    ],
    example: {
      wrong: 'console.log(total);',
      correct: 'const total = 10;\nconsole.log(total);'
    }
  },
  {
    keyword: 'Unexpected token',
    meaning: 'JavaScript encontro un simbolo o palabra que no esperaba en esa parte del codigo.',
    commonCauses: [
      'Falta una coma, llave, parentesis o corchete.',
      'Hay un caracter extra en el codigo.',
      'La sintaxis de JSON o JavaScript no es valida.'
    ],
    fixes: [
      'Revisa la linea indicada por el error.',
      'Comprueba que todas las llaves y parentesis cierren correctamente.',
      'Si es JSON, usa comillas dobles en las claves y strings.'
    ],
    example: {
      wrong: 'const user = { name: "Ana", age: 20, };',
      correct: 'const user = { name: "Ana", age: 20 };'
    }
  },
  {
    keyword: 'Failed to fetch',
    meaning: 'El navegador no pudo completar una peticion fetch.',
    commonCauses: [
      'La URL esta mal escrita.',
      'El servidor esta apagado.',
      'Hay un problema de CORS.',
      'No hay conexion a internet o a la red local.'
    ],
    fixes: [
      'Verifica que la URL sea correcta.',
      'Confirma que el servidor este ejecutandose.',
      'Revisa la configuracion de CORS si llamas a otra API.',
      'Prueba la URL directamente en el navegador o en Postman.'
    ],
    example: {
      wrong: 'fetch("http://localhost:5000/users");',
      correct: 'fetch("http://localhost:3000/users");'
    }
  }
];

module.exports = commonErrors;
