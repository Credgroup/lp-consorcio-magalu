window.onload = function () {


  var params = new URLSearchParams(window.location.search)
  //var grupo = params.get("grupo")
  window.cpf1 = validarCPF(params.get("cpf1"))
  window.cpf2 = validarParametro(params.get("cpf1"))
  window.idsegurado = validarParametro(params.get("idsegurado"))
  window.data_encerramento_grupo = validarParametro(params.get("data_encerramento_grupo"))
  const pepValor = validarParametro(params.get("pep"))
  pegarValorPeP(pepValor)

  const cota = validarParametro(params.get("cota"))
  const taxa = validarParametro(params.get("taxa"))
  const valorcredito = validarParametro(params.get("valorcredito"))
  const faixarenda = validarParametro(params.get("faixarenda"))
  console.log(faixarenda)
  pegarValorRenda(faixarenda)


  //Transformando valores em numeros
  const taxaNumerica = parseFloat(taxa.replace(',', '.'));
  const valorCreditoNumerico = parseFloat(valorcredito);
  const premio_mensal = (taxaNumerica * valorCreditoNumerico) / 100;
  window.valor_mes = String(premio_mensal)
  window.taxa = taxa
  window.valorcredito = valorcredito



  const premio_mensal_formatado = premio_mensal.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const grupo = validarParametro(params.get("grupo"))
  console.log("PEGANDO O GRUPO", grupo)
  const StrongGrupoElemente = document.querySelector("#StrongGrupoVar")

  StrongGrupoElemente.textContent = grupo

  const StrongPremio_mensalElemente = document.querySelector("#StrongPremio_mensalVar")
  StrongPremio_mensalElemente.textContent = premio_mensal_formatado

  const StrongCotaElemente = document.querySelector("#StrongCotaVar")
  console.log("PEGANDO A COTA", cota)
  StrongCotaElemente.textContent = cota

  const dataDeNas = validarParametro(params.get("dataDeNas"))
  pegarDataCerta(dataDeNas)



  const cleanUrl = window.location.pathname + window.location.hash;
  window.history.replaceState(null, document.title, cleanUrl);
}

// const input = document.getElementById('renda');

//   input.addEventListener('input', function () {
//     let value = this.value;

//     // Remove tudo que não for número
//     value = value.replace(/\D/g, '');

//     // Se vazio, limpa o campo
//     if (value === '') {
//       this.value = '';
//       return;
//     }

//     // Converte para número (centavos)
//     const number = Number(value) / 100;

//     // Formata para Real Brasileiro
//     this.value = number.toLocaleString('pt-BR', {
//       style: 'currency',
//       currency: 'BRL'
//     });
//   });

const input = document.getElementById('renda');


function formatarRenda(el) {
  let value = el.value;
  if (!value) return;
  value = value.replace(/\D/g, '');

  // Se vazio, limpa o campo
  if (value === '') {
    el.value = '';
    return;
  }

  // Converte para número (centavos)
  const number = Number(value) / 100;

  // Formata para Real Brasileiro
  el.value = number.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

// ao digitar
// input.addEventListener('input', function () {
//   formatarRenda(this);
// });

function pegarDataCerta(elemento) {
  try {
    const [dia, mes, ano] = elemento.split(/[-/]/).map(Number);

    const data = new Date(ano, mes - 1, dia);

    const anoFormatado = data.getFullYear();
    const mesFormatado = String(data.getMonth() + 1).padStart(2, '0');
    const diaFormatado = String(data.getDate()).padStart(2, '0');

    const dataFormatada = `${anoFormatado}-${mesFormatado}-${diaFormatado}`;

    document.getElementById("nascimento").value = dataFormatada;
  } catch (error) {
    console.log("Ocorreu um erro na hora de pegar o valor da data de nascimento");
  }
}

function pegarValorRenda(elemento) {
  try {
    let valor = elemento.toString();
  
    if (valor.includes(',') || valor.includes('.')) {
      valor = valor.split(/[.,]/)[0];
    }
  
    const renda = document.getElementById("renda");
    renda.value = valor;
  } catch (error) {
    console.error("Ocorreu um erro na hora de setar o valor da renda")
  }
}

function getDeviceData() {
  const nav = navigator;

  const userAgent = nav.userAgent || '';
  const uaData = nav.userAgentData || null;

  const data = {
    // Básico
    languages: nav.languages || [],
    mobile: uaData?.mobile ?? /Mobile|Android|iPhone|iPad/i.test(userAgent),
    deviceType: getDeviceType(userAgent),
    browser: getBrowser(userAgent),
    os: getOS(userAgent),

    
    hardware: {
      cpuCores: nav.hardwareConcurrency || null,
      memoryGB: nav.deviceMemory || null,
      maxTouchPoints: nav.maxTouchPoints || 0
    },

    locate: Intl.DateTimeFormat().resolvedOptions().timeZone,
    localTime: new Date().toISOString()
    
  };

  return data;
}

function getDeviceType(ua) {
  if (/tablet|ipad/i.test(ua)) return 'Tablet';
  if (/mobile|android|iphone/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function getBrowser(ua) {
  if (/edg/i.test(ua)) return 'Edge';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Unknown';
}

function getOS(ua) {
  if (/windows nt/i.test(ua)) return 'Windows';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/mac os x/i.test(ua)) return 'MacOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Unknown';
}



function pegarValorPeP(elemento) {
  try {
    const valor = elemento?.toLowerCase()
    const element = document.getElementById("pep")
    if (valor === "sim") {
      element.value = "true";
    } else if (valor === "não" || valor === "nao") {
      element.value = "false";
    } else {
      console.warn("Valor inesperado:", valor);
    }
  } catch (erro) {
    console.error("Erro ao atualizar o campo PEP:", erro);
  }
}

function validarParametro(elemento) {
  if (elemento == null) {
    elemento = "valor não encontrado"
  }
  return elemento
}
function validarCPF(elemento) {

  document.getElementById('corpo').style.display = 'block';

  try {
    elemento = elemento.substring(0, 3);
    return elemento
  }
  catch (error) {
    console.log("deu erro :(")
    document.getElementById('sumir').style.display = 'none';
    document.getElementById('sumirDados').style.display = 'block';
  }
}

// ===== Utilitários =====
const qs = new URLSearchParams(location.search);
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const dataLayer = window.dataLayer = window.dataLayer || [];

// Prefill de campos por querystring
const prefillMap = { cpf: '#cpf', nome: '#nome', rg: '#rg', endereco: '#endereco', telefone: '#telefone', grupo: '#grupo', cota: '#cota', profissao: '#profissao', renda: '#renda', pep: '#pep', prazo: '#prazo', premio: '#preco', cep: '#cep', bairro: '#bairro', cidade: '#cidade', uf: '#uf', taxa: '#taxa', valorcredito: '#valorcredito' };

Object.entries(prefillMap).forEach(([k, sel]) => { const val = qs.get(k); if (val && $(sel)) { if (sel === '#preco') { $(sel).textContent = val; } else { $(sel).value = val; } } });

// UTM tracking
['utm_source', 'utm_medium', 'utm_campaign'].forEach(k => { const v = qs.get(k); if (v) $('#' + k).value = v; });

// Ano no rodapé
$('#ano').textContent = new Date().getFullYear();

// Máscara CPF
$('#cpf').addEventListener('input', e => { let v = e.target.value.replace(/\D/g, '').slice(0, 11); v = v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'); e.target.value = v; });

// Validação CPF
function validaCPF(cpf) {
  return cpf === cpf1;
}

function data() {
  // horário de Brasília
  let agora = new Date();
  let options = { timeZone: "America/Sao_Paulo" };
  let dataBrasilia = new Date(agora.toLocaleString("en-US", options));

  // soma +3 horas
  dataBrasilia.setHours(dataBrasilia.getHours() + 3);

  // pega ano e hora
  let ano = dataBrasilia.getFullYear();
  let hora = dataBrasilia.getHours().toString().padStart(2, "0");

  // resto da data (dia e mês)
  let dia = dataBrasilia.getDate().toString().padStart(2, "0");
  let mes = (dataBrasilia.getMonth() + 1).toString().padStart(2, "0");

  // monta resultado: ANO + dia/mês + HORA
  let resultado = `${ano}${dia}${mes}${hora}`;

  return resultado;
}

function getFormattedDate() {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0'); // meses começam em 0
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function normalizarData(data) {
  if (!data || typeof data !== "string") return data;
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
    return data;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  }
  return data;
}


// Idade (anos completos)
function idade(nasc) { const d = new Date(nasc); if (isNaN(+d)) return null; const t = new Date(); let i = t.getFullYear() - d.getFullYear(); const m = t.getMonth() - d.getMonth(); if (m < 0 || (m === 0 && t.getDate() < d.getDate())) i--; return i; }

function show(el) { el.classList.remove('hide'); }
function hide(el) { el.classList.add('hide'); }
function stepActive(n) { const dots = $$('.stepper .dot'); dots.forEach((d, i) => d.classList.toggle('active', i < n)); }

// Fluxo: validar CPF → buscar dados → mostrar formulário
$('#btnCpf').addEventListener('click', async () => {
  let cpf = $('#cpf').value.trim();
  if (!validaCPF(cpf)) { $('#cpfError').classList.remove('hide'); return; }
  $('#cpfError').classList.add('hide');
  $('#cpf_hidden').value = cpf.replace(/\D/g, '');

  hide($('#step-cpf'));
  show($('#form-adesao'));
  stepActive(2);
  dataLayer.push({ event: 'cpf_validado' });
  console.log(input)
  let novoValor = input
  novoValor.value = novoValor.value + '00'
  formatarRenda(input);
});

$('#btnLimpar').addEventListener('click', () => { $('#cpf').value = ''; $('#cpf').focus(); });

// Envio Opt‑in
$('#form-adesao').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nasc = $('#nascimento').value; const i = idade(nasc);
  // const prazo = parseInt($('#prazo').value || '0', 10);
  const prazo = 0
  const elegivel = i != null && i >= 14 && i <= 69 && (i + (isFinite(prazo) ? prazo / 12 : 0)) <= 78;
  if (!elegivel) { const box = $('#eligError'); box.textContent = i == null ? 'Preencha sua data de nascimento.' : 'Você não atende aos critérios de elegibilidade (idade e/ou prazo).'; box.classList.remove('hide'); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (!$('#consent').checked) { const box = $('#eligError'); box.textContent = 'Para continuar, aceite as Condições Gerais e o uso de dados (LGPD).'; box.classList.remove('hide'); return; }
  $('#eligError').classList.add('hide');

  function somarAno(anoAlvo) {
    const hoje = new Date();
    hoje.setFullYear(anoAlvo);

    const dd = String(hoje.getDate()).padStart(2, "0");
    const mm = String(hoje.getMonth() + 1).padStart(2, "0");
    const yyyy = hoje.getFullYear();

    return `${dd}/${mm}/${yyyy}`;
  }


  const DeviceData = getDeviceData();

  let rendaFinal = $('#renda').value
  rendaFinal = rendaFinal.replace("R$", "").trim()

  let dataDeEnvio = getFormattedDate()
  const valorDoTelefone = document.getElementById("telefone").value
  const ddd = valorDoTelefone.slice(0, 2)
  
  const valorDoNascimento = document.getElementById("nascimento").value
  const dataCorreta = normalizarData(valorDoNascimento)
  const nomeSocial = document.getElementById("nomesocial").value
  const dataFinal = somarAno(window.data_encerramento_grupo)

  const formFields = document.querySelectorAll(".input-field-adesao-form")

  const fieldsFromForm = Array.from(formFields).map(field => {
    // Pegar as opções se for um select
    let options = null;
    if (field.tagName.toLowerCase() === 'select') {
      options = Array.from(field.options)
        .filter(opt => opt.value !== '') // Ignora o "Selecione..."
        .map(opt => `${opt.text}:${opt.value}`)
        .join(';') + ';'; 
    }

    return {
        campoApi: field.name || field.id,
        // Usamos dataset para resgatar propriedades que salvamos nele ao criar ou nome alternativo:
        nome: field.dataset.nome || document.querySelector(`label[for="${field.id}"]`)?.textContent.replace(' *', '') || '',
        obrigatorio: field.required,
        type: field.tagName.toLowerCase() === 'select' ? 'select' : field.type,
        campoCompartilhado: field.dataset.campoCompartilhado === 'true',
        dominio: field.dataset.dominio === 'true',
        desabilitar: field.disabled,
        tamanho: field.maxLength !== -1 ? field.maxLength : null,
        autoPreencher: field.dataset.autoPreencher === 'true',
        options: options,
        conteudo: field.value // O 'conteudo' propriamente dito preenchido pelo usuário
    }
  })

  const dados = fieldsFromForm.reduce((acc, field) => {
    acc[field.campoApi] = field.conteudo
    return acc
  }, {})  

  dados.telefone = valorDoTelefone
  dados.nascimento = dataCorreta
  dados.ddd = ddd
  dados.renda = rendaFinal
  dados.data_encerramento_grupo = dataFinal
  dados.optin = true
  dados.cpf = cpf2
  dados.conf = true
  dados.data = dataDeEnvio
  dados.premio_de_seguro = window.valor_mes
  dados.taxa = window.taxa
  dados.valor_credito = window.valorcredito
  dados.nomesocial = nomeSocial

  const payload = {
    DadosDipositivos: DeviceData,
    idsegurado: idsegurado,
    dados: [dados]
  };

  try {
    // let token2 = "TWFnYWx1Okd2OUByTCF4RnoyI0twOHFOdCQxVXc2ZQ=="

    const btn = document.getElementById('btnOptIn');
    btn.disabled = true;
    btn.style.backgroundColor = '#f7b97a';
    btn.style.cursor = 'not-allowed';
    btn.textContent = 'Enviando...';

    const username = "Magalu";
    const password = "Gv9@rL!xFz2#Kp8qNt$1Uw6e";

    const credentials = btoa(`${username}:${password}`);

    let token = data()
    const r = await fetch('(URL_WEBHOOK_ENV)/(URL_SENDDATA_WEBHOOK_ENV)', { method: 'POST', headers: { "Content-Type": "application/json", "Authorization": `Basic ${credentials}`, "token": `${token}` }, body: JSON.stringify(payload) });


    if (!r.ok) throw new Error('Falha ao enviar');
  } catch (err) { const box = $('#eligError'); box.textContent = 'Não foi possível concluir agora. Tente novamente.'; box.classList.remove('hide'); return; }
  finally {
    document.getElementById('btnOptIn').disabled = false;
  }


  hide($('#form-adesao'));
  $('#okMsg').textContent = 'Obrigado! Enviaremos a confirmação e próximas etapas para seu e‑mail.';
  show($('#step-ok'));
  stepActive(3);
  dataLayer.push({ event: 'optin_enviado' });
});

// --- Funções para gerar formulário dinâmico ---
async function getFormAdesaoFields() {

  let fieldsData = []
  const idProduto = "200002"
  
  await fetch(`https://hmlapicrm.ekio.digital/api/crm/product/find/layouts/lp/${idProduto}`, {
    method: 'GET',
    headers: {
      "Content-Type": "application/json",
      "X-Token": `${gerarTokenFixo()}`,
    }
  }).then(r => r.json()).then(r => {
    console.log("Resposta da API:", r);
    const res = r
    const layoutSelected = res.find(item => item.tpLayout === 19856);
    console.log("Layout selecionado:", layoutSelected.layout); 
    fieldsData = layoutSelected.layout;
  }).catch(err => {
    console.error("Erro na busca do layout da API:", err);
  })
  
  return fieldsData;
}

async function renderDinamicForm() {
  const fields = await getFormAdesaoFields();
  const container = document.getElementById('dynamic-fields-container');
  const submitButton = document.getElementById('btnOptIn');
  const checkboxOptin = document.getElementById('checkbox-orange-optin');

  if(!container) return;
  container.innerHTML = '';

  console.log(fields)

  if(fields.length === 0) {
    container.innerHTML = '<h2>Nenhum campo disponível.</h2>';
    submitButton.style.display = 'none';
    submitButton.disabled = true;
    checkboxOptin.style.display = 'none';
    checkboxOptin.innerHTML = '';
    return;
  }

  let currentRow = null;

  fields.forEach(field => {
    if (field.visual == false) return;

    if (!currentRow || field.colSpan2) {
      currentRow = document.createElement('div');
      currentRow.className = 'row';
      container.appendChild(currentRow);
    }

    const fieldDiv = document.createElement('div');
    if (field.colSpan2) fieldDiv.className = 'col-span-2';

    const label = document.createElement('label');
    label.htmlFor = field.campoApi;
    label.textContent = field.nome + (field.obrigatorio ? ' *' : '');
    fieldDiv.appendChild(label);

    if (field.type === 'select') {
      const select = document.createElement('select');
      select.id = field.campoApi;
      select.name = field.campoApi;
      select.className = 'input-field-adesao-form';
      
      // Guardar propriedades customizadas da API no element
      select.dataset.nome = field.nome;
      select.dataset.campoCompartilhado = !!field.campoCompartilhado;
      select.dataset.dominio = !!field.dominio;
      select.dataset.autoPreencher = !!field.autoPreencher;

      if (field.obrigatorio) select.required = true;
      if (field.desabilitar) select.disabled = true;

      if (field.options) {
        let optsArray = [];
        if (typeof field.options === 'string') {
          // Ex: "Sim:true;Não:false;"
          const parts = field.options.split(';').filter(p => p.trim() !== '');
          optsArray = parts.map(p => {
            const [lbl, val] = p.split(':');
            return { label: lbl.trim(), value: val ? val.trim() : '' };
          });
          optsArray.unshift({ label: 'Selecione...', value: '' });
        } else if (Array.isArray(field.options)) {
          optsArray = field.options;
        }

        optsArray.forEach(opt => {
          const option = document.createElement('option');
          option.value = opt.value;
          option.textContent = opt.label;
          select.appendChild(option);
        });
      } else {
        const fallbackOption = document.createElement('option');
        fallbackOption.value = '';
        fallbackOption.textContent = 'Selecione...';
        select.appendChild(fallbackOption);
      }
      fieldDiv.appendChild(select);
    } else {
      const input = document.createElement('input');
      input.type = field.type || 'text';
      input.id = field.campoApi;
      input.name = field.campoApi;
      input.className = 'input-field-adesao-form';

      // Guardar propriedades customizadas da API no element
      input.dataset.nome = field.nome;
      input.dataset.campoCompartilhado = !!field.campoCompartilhado;
      input.dataset.dominio = !!field.dominio;
      input.dataset.autoPreencher = !!field.autoPreencher;

      if (field.obrigatorio) input.required = true;
      if (field.desabilitar) input.disabled = true;
      if (field.tamanho) input.maxLength = field.tamanho;
      if (field.placeholder) input.placeholder = field.placeholder;
      fieldDiv.appendChild(input);
    }

    if (field.hint) {
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = field.hint;
      fieldDiv.appendChild(hint);
    }

    currentRow.appendChild(fieldDiv);

    if (field.colSpan2 || currentRow.children.length === 2) {
      currentRow = null;
    }
  });

  const inputRendaNovo = document.getElementById('renda');
  if (inputRendaNovo) {
    inputRendaNovo.addEventListener('input', function() {
      formatarRenda(this);
    });
  }
  
  // Refazer o preenchimento inicial apos renderizar
  Object.entries(prefillMap).forEach(([k, sel]) => {
    const val = qs.get(k);
    if (val) {
      const el = document.querySelector(sel);
      if (el) {
        if (sel === '#preco') { el.textContent = val; }
        else { el.value = val; }
      }
    }
  });
}

// Inicializa o form ao carregar
renderDinamicForm();

function gerarTokenFixo() {
  const agora = new Date();

  // Soma 3 horas (3 * 60 * 60 * 1000 ms)
  const agoraComMais3Horas = new Date(agora.getTime() + 3 * 60 * 60 * 1000);

  const ano = agoraComMais3Horas.getFullYear();
  const mes = String(agoraComMais3Horas.getMonth() + 1).padStart(2, "0");
  const dia = String(agoraComMais3Horas.getDate()).padStart(2, "0");
  const hora = String(agoraComMais3Horas.getHours()).padStart(2, "0");

  const dataHora = `${ano}${mes}${dia}${hora}`;

  return "kokdasa" + dataHora;
}