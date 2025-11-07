$(function () {
    $('#toggle-form').on('click', function () {
    const $form = $('#form-galeria');
    $form.slideToggle(220, () => {
    const isVisible = $form.is(':visible');
    $('#toggle-form').attr('aria-expanded', String(isVisible));
    $form.attr('aria-hidden', String(!isVisible));
    if (isVisible) $('#endereco-imagem-nova').trigger('focus');
    });
});

$('#botao-cancelar').on('click', function () {
    $('#form-galeria').slideUp(200, () => {
    $('#toggle-form').attr('aria-expanded', 'false');
    $('#form-galeria').attr('aria-hidden', 'true');
    });
});

$('form').on('submit', function (e) {
    e.preventDefault();
    const url = $('#endereco-imagem-nova').val().trim();

    try { new URL(url); } catch {
    alert('Insira uma URL válida (https://...)');
    return;
    }

    const $item = $(`
    <li class="card" style="display:none">
        <img src="${url}" alt="Imagem adicionada pelo usuário" loading="lazy" />
        <div class="overlay-imagem-link">
        <a href="${url}" target="_blank" rel="noopener" title="Ver imagem em tamanho real">
            Ver imagem em tamanho real
        </a>
        </div>
        </li>
    `);

    $item.appendTo('.gallery').fadeIn(250);
    $('#endereco-imagem-nova').val('').trigger('blur');
    });
});
