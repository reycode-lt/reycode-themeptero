@extends('layouts.admin')

@include('partials/admin.settings.nav', ['activeTab' => 'basic'])

@section('title')
    Settings
@endsection

@section('content-header')
    <h1>Panel Settings<small>Configure Pterodactyl to your liking.</small></h1>

    <ol class="breadcrumb">
        <li><a href="{{ route('admin.index') }}">Admin</a></li>

        <li class="active">Settings</li>
    </ol>
@endsection

@section('content')
    @yield('settings::nav')

    <div class="row">
        <div class="col-xs-12">
            <div class="box">
                <div class="box-header with-border">
                    <h3 class="box-title">Panel Settings</h3>
                </div>

                <form action="{{ route('admin.settings') }}" method="POST">
                    <div class="box-body">
                        <div class="row">
                            <div class="form-group col-md-4">
                                <label class="control-label">Company Name</label>

                                <div>
                                    <input type="text" class="form-control" name="app:name" value="{{ old('app:name', config('app.name')) }}" />

                                    <p class="text-muted"><small>This is the name that is used throughout the panel and in emails sent to clients.</small></p>
                                </div>
                            </div>

                            <div class="form-group col-md-4">
                                <label class="control-label">Require 2-Factor Authentication</label>

                                <div>
                                    <div class="btn-group" data-toggle="buttons">
                                        @php
                                            $level = old('pterodactyl:auth:2fa_required', config('pterodactyl.auth.2fa_required'));
                                        @endphp

                                        <label class="btn btn-primary @if ($level == 0) active @endif">
                                            <input type="radio" name="pterodactyl:auth:2fa_required" autocomplete="off" value="0" @if ($level == 0) checked @endif> Not Required
                                        </label>

                                        <label class="btn btn-primary @if ($level == 1) active @endif">
                                            <input type="radio" name="pterodactyl:auth:2fa_required" autocomplete="off" value="1" @if ($level == 1) checked @endif> Admin Only
                                        </label>

                                        <label class="btn btn-primary @if ($level == 2) active @endif">
                                            <input type="radio" name="pterodactyl:auth:2fa_required" autocomplete="off" value="2" @if ($level == 2) checked @endif> All Users
                                        </label>
                                    </div>

                                    <p class="text-muted"><small>If enabled, any account falling into the selected grouping will be required to have 2-Factor authentication enabled to use the Panel.</small></p>
                                </div>
                            </div>

                            <div class="form-group col-md-4">
                                <label class="control-label">Default Language</label>

                                <div>
                                    <select name="app:locale" class="form-control">
                                        @foreach($languages as $key => $value)
                                            <option value="{{ $key }}" @if(config('app.locale') === $key) selected @endif>{{ $value }}</option>
                                        @endforeach
                                    </select>

                                    <p class="text-muted"><small>The default language to use when rendering UI components.</small></p>
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="form-group col-md-6">
                                <label class="control-label">Theme Background URL</label>

                                <div>
                                    <input type="text" class="form-control" name="app:background" value="{{ old('app:background', config('app.background')) }}" placeholder="https://example.com/background.jpg" />

                                    <p class="text-muted"><small>Photo or video URL used as the panel background. Leave empty to use the default aurora background. Uploading a file below will replace this URL.</small></p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="box-footer">
                        {!! csrf_field() !!}

                        <button type="submit" name="_method" value="PATCH" class="btn btn-sm btn-primary pull-right">Save</button>
                    </div>
                </form>
            </div>

            <div class="box">
                <div class="box-header with-border">
                    <h3 class="box-title">Theme Background</h3>
                </div>

                <form action="{{ route('admin.settings.background') }}" method="POST" enctype="multipart/form-data">
                    <div class="box-body">
                        <div class="form-group">
                            <label class="control-label">Upload Background Photo or Video</label>

                            <div>
                                <input type="file" name="background" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" />

                                <p class="text-muted"><small>Upload a photo or video to use as the panel background. It will replace the URL above. Max 10 MB, JPG, PNG, WebP, MP4 or WebM.</small></p>
                            </div>
                        </div>

                        @if(config('app.background'))
                            <div class="form-group">
                                <label class="control-label">Current Background</label>

                                <div>
                                    @if(preg_match('/\.(mp4|webm|mov)(\?.*)?$/i', config('app.background')))
                                        <video src="{{ config('app.background') }}" controls muted loop style="max-width: 320px; border: 3px solid #17130c;"></video>
                                    @else
                                        <img src="{{ config('app.background') }}" alt="Current background" style="max-width: 320px; border: 3px solid #17130c;" />
                                    @endif
                                </div>
                            </div>
                        @endif
                    </div>

                    <div class="box-footer">
                        {!! csrf_field() !!}

                        <button type="submit" class="btn btn-sm btn-primary pull-right">Upload</button>
                    </div>
                </form>

                @if(config('app.background'))
                    <form action="{{ route('admin.settings.background.delete') }}" method="POST">
                        <div class="box-footer">
                            {!! csrf_field() !!}

                            <button type="submit" name="_method" value="DELETE" class="btn btn-sm btn-danger pull-right">Remove Background</button>
                        </div>
                    </form>
                @endif
            </div>
        </div>
    </div>
@endsection
