let a=document.getElementById("like");
        let b=document.getElementById("dis")
        let r=document.getElementById("span")
        let c=parseInt(sessionStorage.getItem('c')) || 0;
        let s=parseInt (sessionStorage.getItem('s')) || 0;
        a.textContent=c;
        b.textContent=s;
        r.textContent=c+s;
        function add(){
            c++;
            sessionStorage.setItem('c',c)
            a.textContent=c;
            r.textContent=c+s;
            sessionStorage.setItem('r',c+s)
        }
        function sub(){
            s++;
            sessionStorage.setItem('s',s)
            b.textContent=s;
            r.textContent=c+s;
            sessionStorage.setItem('r',c+s)
        }
        