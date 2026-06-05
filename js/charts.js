// ===== CHARTS — VILLA GLOBAL EDUCATION — RELATÓRIO MAIO 2026 =====

Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.pointStyle = 'circle';
Chart.defaults.plugins.legend.labels.padding = 18;
Chart.defaults.animation.duration = 1400;
Chart.defaults.animation.easing = 'easeOutQuart';

const C = { navy:'#0D1B6E', blue:'#1A3CFF', teal:'#17A697', slate:'#4A6AFF', purple:'#5B2C6F' };

const TIP = {
  backgroundColor:'#FFFFFF', titleColor:'#111111', bodyColor:'#555555',
  borderColor:'rgba(0,0,0,0.09)', borderWidth:1, cornerRadius:10, padding:14,
  titleFont:{weight:'700',size:13}, bodyFont:{size:12}, displayColors:false,
};

const centerTextPlugin = {
  id:'centerText',
  afterDraw(chart) {
    const cfg = chart.config.options.plugins?.centerText;
    if (!cfg?.lines) return;
    const {ctx, chartArea:{left,right,top,bottom}} = chart;
    const cx=(left+right)/2, cy=(top+bottom)/2;
    ctx.save();
    cfg.lines.forEach(l => {
      ctx.font=`${l.weight||'700'} ${l.size||15}px Inter,sans-serif`;
      ctx.fillStyle=l.color||'#111'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(l.text, cx, cy+(l.dy||0));
    });
    ctx.restore();
  }
};

const dataLabelsPlugin = {
  id:'dataLabels',
  afterDatasetsDraw(chart) {
    if (!chart.config.options.plugins?.dataLabels?.enabled) return;
    const {ctx} = chart;
    const isH = chart.config.options.indexAxis==='y';
    chart.data.datasets.forEach((ds,di) => {
      const meta = chart.getDatasetMeta(di);
      if (meta.hidden) return;
      meta.data.forEach((el,idx) => {
        const val = ds.data[idx]; if (!val) return;
        const label = val>=1000 ? (val>=1000000 ? (val/1000000).toFixed(1).replace('.',',')+' M' : Math.round(val/1000)+'K') : val.toLocaleString('pt-BR');
        ctx.save(); ctx.font='600 10px Inter,sans-serif'; ctx.fillStyle='#444';
        if (isH) { ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(label,el.x+6,el.y); }
        else { ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(label,el.x,el.y-4); }
        ctx.restore();
      });
    });
  }
};

Chart.register(centerTextPlugin, dataLabelsPlugin);

// ── 1. Google Investment Doughnut ────────────────────────────
const ctxGI = document.getElementById('chartGoogleInvest');
if (ctxGI) new Chart(ctxGI, {
  type:'doughnut',
  data:{
    labels:['PMAX VPF','Demand Gen','PMAX Geral','Pesquisa'],
    datasets:[{data:[1831.71,1846.17,1771.17,212.33],backgroundColor:[C.navy,C.blue,C.teal,C.slate],borderColor:'#FFF',borderWidth:3,hoverOffset:6}]
  },
  options:{responsive:true,maintainAspectRatio:false,cutout:'65%',
    plugins:{
      legend:{position:'bottom',labels:{font:{size:11,weight:'500'},color:'#444'}},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const t=c.dataset.data.reduce((a,b)=>a+b,0);
        return '  R$ '+c.parsed.toFixed(2).replace('.',',')+'  ('+((c.parsed/t)*100).toFixed(1)+'%)';
      }}},
      centerText:{lines:[{text:'R$ 5.661',size:16,weight:'800',color:'#111',dy:-10},{text:'investido',size:10,weight:'500',color:'#888',dy:10}]}
    }
  }
});

// ── 2. Google Conversions Doughnut ───────────────────────────
const ctxGC = document.getElementById('chartGoogleConv');
if (ctxGC) new Chart(ctxGC, {
  type:'doughnut',
  data:{
    labels:['PMAX VPF','Demand Gen','PMAX Geral','Pesquisa'],
    datasets:[{data:[83,57,57,0.01],backgroundColor:[C.navy,C.blue,C.teal,'#DDD'],borderColor:'#FFF',borderWidth:3,hoverOffset:6}]
  },
  options:{responsive:true,maintainAspectRatio:false,cutout:'65%',
    plugins:{
      legend:{position:'bottom',labels:{font:{size:11,weight:'500'},color:'#444'}},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const t=197;
        return '  '+Math.round(c.parsed)+' conversões ('+((c.parsed/t)*100).toFixed(1)+'%)';
      }}},
      centerText:{lines:[{text:'197',size:22,weight:'800',color:'#111',dy:-10},{text:'conversões',size:10,weight:'500',color:'#888',dy:10}]}
    }
  }
});

// ── 3. Google Age Demographics Bar ──────────────────────────
const ctxGA = document.getElementById('chartIdadeGoogle');
if (ctxGA) new Chart(ctxGA, {
  type:'bar',
  data:{
    labels:['18–24','25–34','35–44','45–54','55–64','65+'],
    datasets:[{data:[450,143,226,227,85,40],backgroundColor:[C.navy,C.slate,C.blue,C.blue,C.teal,C.teal],borderRadius:8,borderSkipped:false}]
  },
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:22}},
    plugins:{legend:{display:false},dataLabels:{enabled:true},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label+' anos',label:c=>{
        const pcts=['38,4%','12,2%','19,3%','19,4%','7,3%','3,4%'];
        return '  '+c.parsed.y+' cliques ('+pcts[c.dataIndex]+')';
      }}}
    },
    scales:{
      x:{grid:{display:false},border:{display:false},ticks:{font:{size:12,weight:'600'},color:'#444',padding:6}},
      y:{grid:{color:'rgba(0,0,0,0.04)',drawTicks:false},border:{display:false},ticks:{font:{size:11},color:'#AAA',padding:6}}
    }
  }
});

// ── 4. Meta Objetivo Pie ─────────────────────────────────────
const ctxMO = document.getElementById('chartMetaObjetivo');
if (ctxMO) new Chart(ctxMO, {
  type:'doughnut',
  data:{
    labels:['Engajamento (Vídeo)','Visita ao Perfil','Reconhecimento','Tráfego'],
    datasets:[{data:[1958.57,809.39,198.85,57.51],backgroundColor:[C.navy,C.blue,C.teal,C.slate],borderColor:'#FFF',borderWidth:3,hoverOffset:6}]
  },
  options:{responsive:true,maintainAspectRatio:false,cutout:'65%',
    plugins:{
      legend:{position:'bottom',labels:{font:{size:10,weight:'500'},color:'#444',padding:12}},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const t=3024.32; return '  R$ '+c.parsed.toFixed(2).replace('.',',')+'  ('+((c.parsed/t)*100).toFixed(1)+'%)';
      }}},
      centerText:{lines:[{text:'R$ 3.024',size:15,weight:'800',color:'#111',dy:-10},{text:'Meta Ads',size:10,weight:'500',color:'#888',dy:10}]}
    }
  }
});

// ── 5. Segment Bar (EI/EFAI/EFAF/VPF) ───────────────────────
const ctxSeg = document.getElementById('chartSegmentos');
if (ctxSeg) new Chart(ctxSeg, {
  type:'bar',
  data:{
    labels:['EI','EFAI','EFAF','VPF'],
    datasets:[{data:[9946,7116,38442,17330],backgroundColor:[C.navy,C.blue,C.slate,C.teal],borderRadius:8,borderSkipped:false}]
  },
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:22}},
    plugins:{legend:{display:false},dataLabels:{enabled:true},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const labels=['Educação Infantil','Fund. Anos Iniciais','Fund. Anos Finais','Praia do Forte'];
        return ['  '+labels[c.dataIndex],'  '+c.parsed.y.toLocaleString('pt-BR')+' engajamentos'];
      }}}
    },
    scales:{
      x:{grid:{display:false},border:{display:false},ticks:{font:{size:13,weight:'700'},color:'#333',padding:6}},
      y:{grid:{color:'rgba(0,0,0,0.04)',drawTicks:false},border:{display:false},ticks:{font:{size:11},color:'#AAA',padding:6,callback:v=>v>=1000?Math.round(v/1000)+'K':v}}
    }
  }
});

// ── 6. Demographics Age Bar (Meta) ───────────────────────────
const ctxAge = document.getElementById('chartIdade');
if (ctxAge) new Chart(ctxAge, {
  type:'bar',
  data:{
    labels:['25–34','35–44','45–54','55+'],
    datasets:[{data:[37487,53995,28945,3000],backgroundColor:[C.navy,C.blue,C.teal,C.slate],borderRadius:8,borderSkipped:false}]
  },
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:22}},
    plugins:{legend:{display:false},dataLabels:{enabled:true},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label+' anos',label:c=>{
        const pcts=['30,4%','43,7%','23,5%','2,4%'];
        return '  '+c.parsed.y.toLocaleString('pt-BR')+' pessoas ('+pcts[c.dataIndex]+')';
      }}}
    },
    scales:{
      x:{grid:{display:false},border:{display:false},ticks:{font:{size:12,weight:'600'},color:'#444',padding:6}},
      y:{grid:{color:'rgba(0,0,0,0.04)',drawTicks:false},border:{display:false},ticks:{font:{size:11},color:'#AAA',padding:6,callback:v=>v>=1000?Math.round(v/1000)+'K':v}}
    }
  }
});

// ── 7. Demographics Gender Doughnut ─────────────────────────
const ctxGen = document.getElementById('chartGenero');
if (ctxGen) new Chart(ctxGen, {
  type:'doughnut',
  data:{labels:['Feminino','Masculino'],datasets:[{data:[82425,38002],backgroundColor:[C.navy,C.teal],borderColor:'#FFF',borderWidth:4,hoverOffset:8}]},
  options:{responsive:true,maintainAspectRatio:false,cutout:'68%',
    plugins:{
      legend:{position:'bottom',labels:{font:{size:12,weight:'500'},color:'#444'}},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const t=120427; return '  '+c.parsed.toLocaleString('pt-BR')+' pessoas ('+((c.parsed/t)*100).toFixed(1)+'%)';
      }}},
      centerText:{lines:[{text:'68,4%',size:22,weight:'800',color:'#111',dy:-12},{text:'feminino',size:11,weight:'500',color:'#888',dy:12}]}
    }
  }
});

// ── 8. Meta Creatives Horizontal Bar (13 creatives) ─────────
const ctxAds = document.getElementById('chartAnuncios');
if (ctxAds) new Chart(ctxAds, {
  type:'bar',
  data:{
    labels:[
      'Villa Festival EFAF/VPF','Alim. Saudável EI/VPF','Villa Alumna A. Chaves',
      'Espaços q. Acolhem','Lei Lucas','La Couisine','Atividades Integr.',
      'Villa Science','Nossa Pausa','Café c/ Direção','Villa Exp. EI','Acolhimento EI','Villa Exp. EFAI'
    ],
    datasets:[{
      data:[31247,9729,9317,8965,8776,2016,1617,1110,173,122,88,57,22],
      backgroundColor:[C.navy,C.blue,C.blue,C.blue,C.blue,C.teal,C.teal,C.teal,C.slate,C.slate,C.slate,C.slate,C.slate],
      borderRadius:6,borderSkipped:false,
    }]
  },
  options:{
    indexAxis:'y',responsive:true,maintainAspectRatio:false,layout:{padding:{right:55}},
    plugins:{legend:{display:false},dataLabels:{enabled:true},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>'  '+c.parsed.x.toLocaleString('pt-BR')+' engajamentos'}}
    },
    scales:{
      x:{grid:{color:'rgba(0,0,0,0.04)',drawTicks:false},border:{display:false},ticks:{font:{size:10},color:'#AAA',padding:4,callback:v=>v>=1000?Math.round(v/1000)+'K':v}},
      y:{grid:{display:false},border:{display:false},ticks:{font:{size:10,weight:'600'},color:'#333',padding:6}}
    }
  }
});

// ── 9. Analytics Funnel Bar ──────────────────────────────────
const ctxFunil = document.getElementById('chartFunil');
if (ctxFunil) new Chart(ctxFunil, {
  type:'bar',
  data:{
    labels:['Usuários Ativos','Visualizações LP','Confirmações /obrigado'],
    datasets:[{data:[3400,4688,212],backgroundColor:[C.navy,C.blue,C.teal],borderRadius:8,borderSkipped:false}]
  },
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:20}},
    plugins:{legend:{display:false},dataLabels:{enabled:true},
      tooltip:{...TIP,callbacks:{label:c=>'  '+c.parsed.y.toLocaleString('pt-BR')}}
    },
    scales:{
      x:{grid:{display:false},border:{display:false},ticks:{font:{size:11,weight:'600'},color:'#444',padding:4}},
      y:{display:false}
    }
  }
});

// ── 10. Traffic Sources Doughnut ─────────────────────────────
const ctxFontes = document.getElementById('chartFontes');
if (ctxFontes) new Chart(ctxFontes, {
  type:'doughnut',
  data:{
    labels:['Google CPC','Sem dados','Meta Ads','Google Orgânico','Outros'],
    datasets:[{data:[4395,117,107,35,34],backgroundColor:[C.navy,C.slate,C.blue,C.teal,'#DDD'],borderColor:'#FFF',borderWidth:3,hoverOffset:6}]
  },
  options:{responsive:true,maintainAspectRatio:false,cutout:'62%',
    plugins:{
      legend:{position:'bottom',labels:{font:{size:10,weight:'500'},color:'#444',padding:10}},
      tooltip:{...TIP,callbacks:{title:c=>c[0].label,label:c=>{
        const t=4688; return '  '+c.parsed.toLocaleString('pt-BR')+' views ('+((c.parsed/t)*100).toFixed(1)+'%)';
      }}},
      centerText:{lines:[{text:'93%',size:20,weight:'800',color:'#111',dy:-10},{text:'Google CPC',size:9,weight:'500',color:'#888',dy:10}]}
    }
  }
});
