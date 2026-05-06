//VALOR MÍNIMO DE COMPRA
let alertShown = false; 
let lastOrderForm = null;

$(window).on('orderFormUpdated.vtex', function (evt, orderForm) {
  lastOrderForm = orderForm;
    const clientEmail = orderForm?.clientProfileData?.email;
    const orderValue = orderForm?.value || 0;

    const enableButtons = () => {
        $('#cart-to-orderform, #payment-data-submit').removeClass('disabled');
    };

    const disableButtons = () => {
        $('#cart-to-orderform, #payment-data-submit').addClass('disabled');
    };

    const showAlertOnce = (message) => {
        if (!alertShown) {
            alert(message);
            alertShown = true;
        }
    };

    const checkSpecialUser = async (email) => {
        try {
            const res = await fetch(`/api/io/safedata/CL/search?_fields=specialUser&email=${email}`);
            if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
            const data = await res.json();
            return Array.isArray(data) && data.length > 0 && data[0]?.specialUser === true;
        } catch (err) {
            console.error("Erro ao consultar specialUser:", err);
            return false;
        }
    };

    const applyRules = async () => {
        if (!clientEmail) {
            if (orderValue >= 150000) {
                enableButtons();
            } else {
                showAlertOnce("Você não atingiu o mínimo de R$1.500,00");
                disableButtons();
            }
            return;
        }

        try {
            const specialUser = await checkSpecialUser(clientEmail);
			
            const res = await fetch("/api/io/historico-pedidos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: clientEmail }),
            });
	
            if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
            const data = await res.json();
			
            const validOrders = data?.list?.filter(order => order.status !== "canceled") || [];
            const hasOrders = validOrders.length > 0;

            if (!hasOrders) {
                // Primeira compra
                if (specialUser) {
                    // Liberado, aplica mínimo de 500
                    if (orderValue >= 50000) {
                        enableButtons();
                    } else {
                        showAlertOnce("Você não atingiu o mínimo de R500,00");
                        disableButtons();
                    }
                } else {
                    // Não liberado, aplica mínimo de 1500
                    if (orderValue >= 150000) {
                        enableButtons();
                    } else {
                        showAlertOnce("Você não atingiu o mínimo de R$1.500,00");
                        disableButtons();
                    }
                }
            } else {
                // Segunda compra em diante
                if (orderValue >= 50000) {
                    enableButtons();
                } else {
                    showAlertOnce("Você não atingiu o mínimo de R$300,00");
                    disableButtons();
                }
            }
        } catch (err) {
            console.error("Erro ao consultar histórico ou specialUser:", err);
        }
    };

    applyRules();
});
          

$(document).ajaxStop(function () {
  $('#cart-link-coupon-add span[data-i18n="totalizers.coupon"]').text("cupom");

  function seeRecived(val) {
    if (val) {
      if (val === "Retirada no Local") {
        if ($(".srp-data .srp-result").hasClass("sedex")) {
          $(".srp-data .srp-result").removeClass("sedex");
        } else if ($(".srp-data .srp-result").hasClass("retirada")) {
          $(".srp-data .srp-result").removeClass("retirada");
        }
        $(".srp-data .srp-result").addClass("retirada");
      } else if (val === "SEDEX") {
        if ($(".srp-data .srp-result").hasClass("sedex")) {
          $(".srp-data .srp-result").removeClass("sedex");
        } else if ($(".srp-data .srp-result").hasClass("retirada")) {
          $(".srp-data .srp-result").removeClass("retirada");
        }
        $(".srp-data .srp-result").addClass("sedex");
      }
    } else {
    }
  }
  seeRecived($("select.srp-delivery-select").val());
  $(document).on("change", "select.srp-delivery-select", function () {
    var value = $(this).val();
    seeRecived(value);
  });

  //Verificação do alert para Pix
  if ($(".VTEX-PIX__modal-outer-container").is(":visible")) {
    alert(
      "1- Abra o APP do seu banco\n2-Cole o código copiado cima na opção PIX.\n3-Confira os dados e prossiga com o pagamento."
    );
  }
});

$(document).ajaxStop(async function () {
     const response =  await fetch('/api/dataentities/CV/search?_fields=name,codigovendedor')
    const data = await response.json()
    const marketingData = lastOrderForm?.marketingData;
    
    if(!data.length || !data) return;
  

const listItems = data.map(vendedor => `<li class="sellerOption">${vendedor.codigovendedor}</li>`).join('');
const couponCondition = marketingData && marketingData.utmCampaign && data.find(seller => seller.codigovendedor === marketingData.utmCampaign)

  const html = `
  <form class="vendedor-cupon">
    <fieldset class="coupon-fieldset">
      <div class="cupom-insert" style="display: block">
        <p class="coupon-label">
          <label for="vendedor-cupon-input">Vendedor</label>
        </p>
        <div class="coupon-fields-list-wrapper">
        <div class="coupon-selected-wrapper"> 
        <span class="coupon-selected ${couponCondition ? 'selected' : ''}"> ${couponCondition ? marketingData.utmCampaign :  'Selecione o vendedor.'} </span>
            ${
                couponCondition ? '<img  title="limpar cupom" src="/arquivos/close-cupom.png" />' : ''
            }
        </div>
        <ul class="coupon-fields-list">
               ${listItems}
        </ul>
        </div>
      </div>
    </fieldset>
  </form>
  `;

  if ($("form.vendedor-cupon").length === 0) {
    $("form.coupon-form").after(html);
  }
});

$(document).on("click", ".sellerOption", async function (e) {
  e.preventDefault();
    const code = e.target.textContent 
  if (code) {
    try {
      const data = {
        coupon: "",
        marketingTags: [],
        utmSource: "",
        utmMedium: "",
        utmCampaign: `${code}`,
        utmiPage: "",
        utmiPart: "",
        utmiCampaign: "",
      };
      await vtexjs.checkout
        .sendAttachment('marketingData', data)
        .done(function (orderForm) {
          return orderForm
        });
    } catch (error) {
    //   alert("Cupom inválido.");
    }
  } else {
    alert("Cupom não informado.");
  }
});
$(document).on("click", ".coupon-selected-wrapper img", async function (e) {
  e.preventDefault();
   await vtexjs.checkout
        .sendAttachment('marketingData', {})
        .done(function (orderForm) {
          return orderForm
        });
});

window.addEventListener('click',async({target}) => {
      const $vendedorWrapper = document.querySelector('.cart-template.full-cart .totalizers .coupon-fields-list-wrapper')
      const $selectedCupom = document.querySelector('.cart-template.full-cart .totalizers .coupon-selected')
      if(!target.classList.contains('coupon-selected'))return;
      $vendedorWrapper.classList.toggle('active')
        
        if(target.classList.contains('sellerOption')){
            $selectedCupom.textContent = target.textContent
            $selectedCupom.classList.add('selected')
        }

})

function getByFetch(url, method = "GET") {
  return fetch(url, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application",
      Method: method,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.length === 0) {
        throw new Error("Erro");
      } else {
        return data[0];
      }
    });
}

function postByFetch(url, data) {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application",
    },
    body: JSON.stringify(data),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.length === 0) {
        throw new Error("Erro");
      } else {
        return data;
      }
    });
}
