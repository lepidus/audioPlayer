<?php

import('lib.pkp.classes.plugins.GenericPlugin');
import('classes.core.Application');
import('classes.template.TemplateManager');
import('lib.pkp.classes.plugins.HookRegistry');

class AudioPlayerPlugin extends GenericPlugin
{
    public function register($category, $path, $mainContextId = null)
    {
        $success = parent::register($category, $path);

        if ($success && $this->getEnabled()) {
            HookRegistry::register(
                'TemplateResource::getFilename',
                [$this, '_overridePluginTemplates'],
                HOOK_SEQUENCE_CORE
            );

            HookRegistry::register('TemplateManager::display', [$this, 'assignAudioPlayerToTemplate']);
        }

        return $success;
    }

    public function assignAudioPlayerToTemplate($hookName, $args)
    {
        $templateMgr = $args[0];
        $template = $args[1];

        if ($template == 'frontend/pages/article.tpl') {
            $templateMgr->assign('enableAudioPlayer', true);
        }

        return false;
    }

    public function getDisplayName()
    {
        return __('plugins.generic.audioPlayer.displayName');
    }

    public function getDescription()
    {
        return __('plugins.generic.audioPlayer.description');
    }
}
