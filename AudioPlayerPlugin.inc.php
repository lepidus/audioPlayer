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
            HookRegistry::register('TemplateResource::getFilename', array($this, '_overridePluginTemplates'), HOOK_SEQUENCE_CORE);
        }
        return $success;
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
