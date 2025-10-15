(function() {
    'use strict';

    // --- Injeta CSS no head (apenas uma vez) ---
    var styleId = 'audio-player-styles';
    if (!document.getElementById(styleId)) {
        var style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
    .item.audio-player {
        padding-top: 2rem;
        padding-bottom: 2rem;
        border-top: 1px solid rgba(0,0,0,0.08);
    }
    .item.audio-player h2.label {
        margin: 0 0 1rem 0;
        font-family: "Noto Sans",-apple-system,BlinkMacSystemFont,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif;
        font-size: 1.25rem;
        font-weight: 700;
        line-height: 1.75rem;
        color: rgba(0,0,0,0.87);
    }
    .item.audio-player .value {
        font-family: "Noto Sans",-apple-system,BlinkMacSystemFont,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif;
    }
    .item.audio-player audio {
        display: block;
        width: 100%;
        max-width: 100%;
    }
    `;
        document.head.appendChild(style);
    }

    /**
     * Verifica se a URL retorna um arquivo de áudio pelo Content-Type
     * Retorna {isAudio: boolean, finalUrl: string }
    */
    async function isAudioFile(href) {
        try {
            var response = await fetch(href, {
                method: 'HEAD',
                cache: 'no-cache',
                redirect: 'follow'
            });

            var finalUrl = response.url;
            var contentType = response.headers.get('Content-Type');
            var isAudio = contentType && contentType.toLowerCase().startsWith('audio/');

            return { isAudio: isAudio, finalUrl: finalUrl };
        } catch (error) {
            // Fallback: verifica pela extensão apenas se houver erro
            var hasAudioExtension = /\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i.test(href);
            return { isAudio: hasAudioExtension, finalUrl: href };
        }
    }

    function createAudioPlayer(href) {
        var audio = document.createElement('audio');
        audio.controls = true;
        audio.preload = 'metadata';
        audio.crossOrigin = 'anonymous';
        audio.src = href;
        audio.textContent = 'Seu navegador não suporta reprodução de áudio.';

        return audio;
    }

    function createAudioItem(text, href) {
        var audioItem = document.createElement('div');
        audioItem.className = 'item audio-player';

        var label = document.createElement('h2');
        label.className = 'label';
        label.textContent = text;

        var valueDiv = document.createElement('div');
        valueDiv.className = 'value';
        valueDiv.appendChild(createAudioPlayer(href));

        audioItem.appendChild(label);
        audioItem.appendChild(valueDiv);

        return audioItem;
    }

    async function initAudioPlayers() {
        var galleysItem = document.querySelector('.item.galleys');
        if (!galleysItem) return;

        var galleryLinks = document.querySelectorAll('.galleys_links a.obj_galley_link');

        // Verifica cada link de forma assíncrona
        var checkPromises = [];
        galleryLinks.forEach(function (link) {
            var text = link.textContent.trim();
            var href = link.href;

            checkPromises.push(
                isAudioFile(href).then(function (result) {
                    return {
                        link: link,
                        text: text,
                        href: href,
                        isAudio: result.isAudio,
                        finalUrl: result.finalUrl
                    };
                })
            );
        });

        // Aguarda todas as verificações
        var results = await Promise.all(checkPromises);

        var audioLinks = [];

        // Coleta e remove links de áudio
        results.forEach(function (result) {
            if (result.isAudio) {
                audioLinks.push({ text: result.text, href: result.finalUrl });
                result.link.parentNode.remove();
            }
        });

        // Insere os players de áudio
        var insertPoint = galleysItem;
        audioLinks.forEach(function (audioData) {
            var audioItem = createAudioItem(audioData.text, audioData.href);
            insertPoint.parentNode.insertBefore(audioItem, insertPoint.nextSibling);
            insertPoint = audioItem;
        });
    }

    // Executa quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAudioPlayers);
    } else {
        initAudioPlayers();
    }
})();
