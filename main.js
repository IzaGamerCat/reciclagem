document.getElementById("btn-enviar").addEventListener("click" , function() {
    let pontos = 0;

    const respostas = {
        q1: "a",
        q2: "c",
        q3: "b",
        q4: "b",
        q5: "c",
        q6: "c",
        q7: "b",
        q8: "b",
        q9: "a",
        q10: "a",
        
    };
    for (let q in respostas) {
        const marcada = document.querySelector(`input[name=${q}]:checked`);
        if (marcada && marcada.value === respostas[q]) {
          pontos++;
        }
      }
    
    
      // Mostrar resultado
      const resultado = document.getElementById("resultado");
      resultado.innerHTML = `Você acertou <strong>${pontos}</strong> de 10 perguntas!`;
    });
    
    
    
    
    