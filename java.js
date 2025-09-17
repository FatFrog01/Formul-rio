

        function mascara_cep()
        { var cep_formatado = document.getElementById("txt_cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("txt_cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("txt_cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }       

        function mascara_cpf()
        { var cpf_formatado = document.getElementById("txt_cpf").value
            if (cpf_formatado[3]!=".")
            {
                if (cpf_formatado[3]!=undefined)
                {
                    document.getElementById("txt_cpf").value=cpf_formatado.slice(0,3)+"."+cpf_formatado[3];
                }
            }
        
            if (cpf_formatado[7]!=".")
            {
                if(cpf_formatado[7]!=undefined)
                {
                    document.getElementById("txt_cpf").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
                }
            }

             if (cpf_formatado[11]!="-")
            {
                if(cpf_formatado[11]!=undefined)
                {
                    document.getElementById("txt_cpf").value=cpf_formatado.slice(0,11)+"-"+cpf_formatado[11]
                }
            }

        }      

        function mascara_tel()
        { var tel_formatado = document.getElementById("txt_tel").value

            if (tel_formatado[0]!="(")
            {
                if (tel_formatado[0]!=undefined)
                {
                    document.getElementById("txt_tel").value = "(" + tel_formatado;
                }
            }
        
            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("txt_tel").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

             if (tel_formatado[4]!=" ")
            {
                if(tel_formatado[4]!=undefined)
                {
                    document.getElementById("txt_tel").value=tel_formatado.slice(0,4)+" "+tel_formatado[4]
                }
            }

            if (tel_formatado[6]!=" ")
            {
                if(tel_formatado[6]!=undefined)
                {
                    document.getElementById("txt_tel").value=tel_formatado.slice(0,6)+" "+tel_formatado[6]
                }
            }

            if (tel_formatado[11]!="-")
            {
                if(tel_formatado[11]!=undefined)
                {
                    document.getElementById("txt_tel").value=tel_formatado.slice(0,11)+"-"+tel_formatado[11]
                }
            }

        } 

        function mascara_cnpj()
        { var cnpj_formatado = document.getElementById("txt_cnpj").value
            if (cnpj_formatado[2]!=".")
            {
                if (cnpj_formatado[2]!=undefined)
                {
                    document.getElementById("txt_cnpj").value=cnpj_formatado.slice(0,2)+"."+cnpj_formatado[2];
                }
            }
        
            if (cnpj_formatado[6]!=".")
            {
                if(cnpj_formatado[6]!=undefined)
                {
                    document.getElementById("txt_cnpj").value=cnpj_formatado.slice(0,6)+"."+cnpj_formatado[6]
                }
            }

             if (cnpj_formatado[10]!="/")
            {
                if(cnpj_formatado[10]!=undefined)
                {
                    document.getElementById("txt_cnpj").value=cnpj_formatado.slice(0,10)+"/"+cnpj_formatado[10]
                }
            }

            if (cnpj_formatado[15]!="-")
            {
                if(cnpj_formatado[15]!=undefined)
                {
                    document.getElementById("txt_cnpj").value=cnpj_formatado.slice(0,15)+"-"+cnpj_formatado[15]
                }
            }

        }      

        function mascara_cod()
        { var cod_formatado = document.getElementById("txt_cod").value
            if (cod_formatado[2]!="_")
            {
                if (cod_formatado[2]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,2)+"_"+cod_formatado[2];
                }
            }
        
            if (cod_formatado[5]!="/")
            {
                if(cod_formatado[5]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,5)+"/"+cod_formatado[5]
                }
            }

            if (cod_formatado[6]!="/")
            {
                if(cod_formatado[6]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,6)+"/"+cod_formatado[6]
                }
            }

            if (cod_formatado[10]!="-")
            {
                if(cod_formatado[10]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,10)+"-"+cod_formatado[10]
                }
            }

            if (cod_formatado[14]!=".")
            {
                if(cod_formatado[14]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,14)+"."+cod_formatado[14]
                }
            }

                        if (cod_formatado[16]!=".")
            {
                if(cod_formatado[16]!=undefined)
                {
                    document.getElementById("txt_cod").value=cod_formatado.slice(0,16)+"."+cod_formatado[16]
                }
            }
        } 
        
        document.getElementById("form").addEventListener("submit", function(event){
        event.preventDefault();
        alert("Formulário enviado.");
        this.submit()});