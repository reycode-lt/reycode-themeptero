<?php

namespace Pterodactyl\Http\Controllers\Admin\Settings;

use Illuminate\View\View;

use Illuminate\Http\Request;

use Illuminate\Http\RedirectResponse;

use Illuminate\Support\Facades\Validator;

use Prologue\Alerts\AlertsMessageBag;

use Illuminate\Contracts\Console\Kernel;

use Pterodactyl\Http\Controllers\Controller;

use Pterodactyl\Traits\Helpers\AvailableLanguages;

use Pterodactyl\Services\Helpers\SoftwareVersionService;

use Pterodactyl\Contracts\Repository\SettingsRepositoryInterface;

use Pterodactyl\Http\Requests\Admin\Settings\BaseSettingsFormRequest;

class IndexController extends Controller
{
    use AvailableLanguages;

    public function __construct(
        private AlertsMessageBag $alert,
        private Kernel $kernel,
        private SettingsRepositoryInterface $settings,
        private SoftwareVersionService $versionService,
    ) {
    }

    public function index(): View
    {
        return view('admin.settings.index', [
            'version' => $this->versionService,

            'languages' => $this->getAvailableLanguages(true),
        ]);
    }

    public function update(BaseSettingsFormRequest $request): RedirectResponse
    {
        foreach ($request->normalize() as $key => $value) {
            $this->settings->set('settings::' . $key, $value);
        }

        $this->kernel->call('queue:restart');

        $this->alert->success('Panel settings have been updated successfully and the queue worker was restarted to apply these changes.')->flash();

        return redirect()->route('admin.settings');
    }

    public function uploadBackground(Request $request): RedirectResponse
    {
        Validator::make($request->all(), [
            'background' => 'required|file|mimes:jpeg,png,jpg,webp,mp4,webm|max:10240',
        ])->validate();

        $directory = public_path('theme');

        if (!is_dir($directory)) {
            mkdir($directory, 0755, true);
        }

        $current = config('app.background');

        if (is_string($current) && str_starts_with($current, '/theme/')) {
            $old = public_path(ltrim($current, '/'));

            if (is_file($old)) {
                unlink($old);
            }
        }

        $file = $request->file('background');

        $filename = 'background-' . time() . '.' . $file->getClientOriginalExtension();

        $file->move($directory, $filename);

        $this->settings->set('settings::app:background', '/theme/' . $filename);

        $this->alert->success('Theme background has been uploaded successfully.')->flash();

        return redirect()->route('admin.settings');
    }

    public function removeBackground(): RedirectResponse
    {
        $current = config('app.background');

        if (is_string($current) && str_starts_with($current, '/theme/')) {
            $old = public_path(ltrim($current, '/'));

            if (is_file($old)) {
                unlink($old);
            }
        }

        $this->settings->set('settings::app:background', '');

        $this->alert->success('Theme background has been removed.')->flash();

        return redirect()->route('admin.settings');
    }
}
