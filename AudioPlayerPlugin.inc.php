<?php

import('lib.pkp.classes.plugins.GenericPlugin');
class AudioPlayerPlugin extends GenericPlugin
{
    public function register($category, $path, $mainContextId = null)
    {
        $success = parent::register($category, $path);
        if ($success && $this->getEnabled()) {
            HookRegistry::register('TemplateManager::display', [$this, 'addScripts']);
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

    public function addScripts($hookName, $args)
    {
        $templateMgr = $args[0];
        $template = $args[1];
        $request = Application::get()->getRequest();

        if ($template != "frontend/pages/article.tpl") {
            return false;
        }

        $templateMgr->addJavaScript(
            'audioplayer',
            $request->getBaseUrl() . '/' . $this->getPluginPath() . '/js/AudioPlayer.js',
            [
                'contexts' => 'frontend',
                'priority' => STYLE_SEQUENCE_LAST,
            ]
        );
    }
}
