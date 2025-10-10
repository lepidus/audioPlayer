<?php
import('lib.pkp.classes.plugins.GenericPlugin');
class AudioPlayerPlugin extends GenericPlugin {

	public function register($category, $path, $mainContextId = NULL) {
		$success = parent::register($category, $path);
		if ($success && $this->getEnabled()) {
		}
		return $success;
	}

	public function getDisplayName() {
		return __('plugins.generic.audioPlayer.displayName');
	}

	public function getDescription() {
		return __('plugins.generic.audioPlayer.description');
	}

}
