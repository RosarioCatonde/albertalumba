








 const text = "Profissional focada em criar conexões autênticas e gerar impacto através de conteúdo relevante e presença digital estratégica. Para propostas de parcerias e colaborações, clique no botão abaixo.";
  let i = 0;
  function typing() {
    if (i < text.length) {
      document.getElementById("typewriter").innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 100);
    }
  }
  typing();


