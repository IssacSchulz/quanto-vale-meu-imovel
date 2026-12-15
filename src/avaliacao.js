export function avaliar({area,precoM2Bairro,quartos=0,vagas=0,idadeAnos=0,reformado=false,mobiliado=false}){
 if(!(area>0)||!(precoM2Bairro>0))throw new Error('área e preço/m² obrigatórios');
 let fator=1+Math.min(quartos,4)*0.02+vagas*0.03-Math.min(idadeAnos,40)*0.002+(reformado?0.06:0)+(mobiliado?0.04:0);
 const central=area*precoM2Bairro*fator;
 return {estimativa:central,faixaBaixa:central*0.92,faixaAlta:central*1.08,fator,aviso:'Estimativa educacional por comparáveis informados, não laudo de avaliação.'};
}
