// PREENCHER PARA ABRIR A LOJA.
// O botão de compra só aparece quando o preço, o link de pagamento e todos os dados do vendedor estiverem preenchidos.
const LOJA={
  preco:null,          // em euros, com IVA incluído se houver. Ex.: 19.9
  portes:null,         // Ex.: '3,90 € para Portugal continental'
  entrega:null,        // Ex.: '3 a 5 dias úteis'
  pagamento:'',        // link de pagamento https (Stripe Payment Link ou semelhante)
  listaEspera:'',      // link https para o formulário da lista de espera
  vendedor:{nome:'',nif:'',morada:'',email:'',telefone:''},
  arbitragem:''        // centro de arbitragem de consumo da zona do vendedor
};
// Endereço https que recebe as respostas de feedback.html (Google Apps Script).
// Enquanto estiver vazio, o site não mostra o convite para dar feedback.
const FEEDBACK='';
