let code1 = 7 + 3
    let code2 = (40 + 40) / 2
    let code3 = 79 % 40
    let message = "The vault has been secured. The combination is:"
    let codeA = code1 + "-" + code2 + "-" +code3
    console.log(codeA);
    let codeB = `${code1}-${code2}-${code3}`
    console.log(codeB)
    console.log(message,codeA,codeB)