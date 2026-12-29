/* ================= CELULAR: O CAMPO DE RESPOSTA (28/12/2026, pedido do Mateus) =================
   Só acrescenta ao campo da Cavada (#ans) e ao nome/código da sala o que o teclado do celular entende:
     enterkeyhint="send" (a tecla Enter vira "enviar"), autocomplete="off" (sem a barra de sugestões de senha/endereço) e,
     no código da sala, inputmode de texto sem corretor. Não troca nada que já estava posto. O resto do acabamento é o css/celular-geral.css.
   GRÁFICOS LEVES (28/12, à noite): uma caixinha a mais nas Configurações, "Gráficos leves (celular fraco)". Fica neste aparelho
     (localStorage "tpLeve", fora do save) e liga window.TOUPIX_LEVE. Com ela ligada, os efeitos que EU fiz ficam baratos: arena do Ragnarok
     com poucas partículas e sem tremor, sem aura animada nos modos de palco, guarda-roupa novo sem cortina/partículas, sem o enfeite do golpe
     na Cavada e sem o título andando com o mouse. NÃO muda o desenho da Cavada, da Naja nem da Masmorra, que são do Christopher.
     O VOLTAR AO PADRÃO das Configurações desliga. GRAFICOS_LEVES = false tira a caixinha.
   Pra desligar: CELULAR_GERAL = false. */
var CELULAR_GERAL = true, GRAFICOS_LEVES = true;
window.TOUPIX_LEVE = (() => { try { return GRAFICOS_LEVES && localStorage.getItem("tpLeve") === "1"; } catch (e) { return false; } })();
(() => {
  "use strict";
  if (!CELULAR_GERAL) return;
  const poe = (id, attrs) => { const e = document.getElementById(id); if (!e) return; Object.keys(attrs).forEach(k => { if (!e.hasAttribute(k)) e.setAttribute(k, attrs[k]); }); };
  const liga = () => { poe("ans", { enterkeyhint: "send", autocomplete: "off" }); poe("oName", { autocomplete: "off", autocorrect: "off", enterkeyhint: "done" }); poe("oCode", { autocomplete: "off", autocorrect: "off", enterkeyhint: "go" }); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", liga); else liga();
  /* a caixinha "Gráficos leves" nas Configurações (#cfg), logo depois do modo acessível */
  const caixa = () => { try { if (!GRAFICOS_LEVES || typeof STR === "undefined" || document.getElementById("cLeve")) return; const ac = document.getElementById("cAcess"), linha = ac && ac.closest(".check"); if (!linha) return;
      Object.assign(STR.pt, { leveCfg: "Gráficos leves (celular fraco)" }); Object.assign(STR.en, { leveCfg: "Light graphics (slow phone)" });
      const d = document.createElement("div"); d.className = "check"; d.innerHTML = '<input type="checkbox" id="cLeve"><label for="cLeve" data-t="leveCfg"></label>'; linha.insertAdjacentElement("afterend", d);
      const c = d.querySelector("input"), l = d.querySelector("label"); l.textContent = tr("leveCfg"); c.checked = !!window.TOUPIX_LEVE;
      c.onchange = () => { window.TOUPIX_LEVE = c.checked; try { if (c.checked) localStorage.setItem("tpLeve", "1"); else localStorage.removeItem("tpLeve"); } catch (e) {} };
      const rst = document.getElementById("cReset"); if (rst) rst.addEventListener("click", () => { window.TOUPIX_LEVE = false; c.checked = false; try { localStorage.removeItem("tpLeve"); } catch (e) {} }); } catch (e) {} };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", caixa); else caixa();
})();
