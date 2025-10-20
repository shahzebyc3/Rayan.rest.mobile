
    // access code (single fixed code as requested)
    const ACCESS_CODE = 'SGreset12345@&';

    const pages = {
      intro: document.getElementById('page-intro'),
      buy: document.getElementById('page-buy'),
      steps: document.getElementById('page-steps'),
      end: document.getElementById('page-end')
    };

    function show(page){ Object.values(pages).forEach(p=>p.classList.remove('active')); page.classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); }

    document.getElementById('code-form').addEventListener('submit', e=>{
      e.preventDefault();
      const code = document.getElementById('access-code').value.trim();
      if(code === ACCESS_CODE){
        alert('Access granted — welcome!');
        show(pages.steps);
      } else {
        alert('Invalid code. Please purchase the access code or try again.');
      }
    });

    document.getElementById('how-to-buy').addEventListener('click', ()=> show(pages.buy));
    document.getElementById('floating-buy').addEventListener('click', ()=> show(pages.buy));
    document.getElementById('back-to-intro').addEventListener('click', ()=> show(pages.intro));
    document.getElementById('to-end').addEventListener('click', ()=> show(pages.end));

  