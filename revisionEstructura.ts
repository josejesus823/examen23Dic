/**
 *  Crea una funcion llamada "revisarEstructura" que reciba como parametro un string con una serie de parentesis (solo parentesis)
 *  la funcion debe devolver true si la estructura de parentesis es valida (es decir que cada simbolo de apertura
 *  tenga un simbolo de cierre adecuado) si la estructura no es valida se debe devolver un false.
 * 
 *  a continuacion vas a ver una serie de ejemplos sobre lo que se debe retornar:
 * 
 *  revisarEstructura("()") -> true
 *  revisarEstructura("()  ()") -> true
 *  revisarEstructura("())") -> false
 *  revisarEstructura("( (((( ())( ))") -> false
 *  revisarEstructura("( ( ( ()) ) () (()) ())") -> true
 */

function revisarEstructura(chars: string): boolean {
    let count1: number = 0;
    let count2: number = 0;
    const charsSplitted: string[] = chars.split("");
    for(let i = 0; i < charsSplitted.length; i++){
        if(charsSplitted[i] === "(") count1++;
        else if(charsSplitted[i] === ")") count2++;
    }
    return (count1 === count2) ? true : false;
}

console.log(revisarEstructura("()"));// true
console.log(revisarEstructura("()  ()")); // true
console.log(revisarEstructura("())")); // false
console.log(revisarEstructura("( (((( ())( ))")); //false
console.log(revisarEstructura("( ( ( ()) ) () (()) ())")); //false
