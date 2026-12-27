<?php

namespace App\Providers\Filament;

use App\Filament\Widgets\LatestInquiries;
use App\Filament\Widgets\SiteOverview;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Navigation\NavigationGroup;
use Filament\Navigation\NavigationItem;
use Filament\Pages\Dashboard;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\Support\Icons\Heroicon;
use Filament\View\PanelsRenderHook;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\HtmlString;
use Illuminate\View\Middleware\ShareErrorsFromSession;

class AdminPanelProvider extends PanelProvider
{
    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->login()
            ->passwordReset()
            ->profile(isSimple: false)
            ->brandName('Green Life Knit Composite Ltd.')
            ->brandLogo(fn () => new HtmlString(Blade::render('<span style="display:flex;align-items:center;gap:.6rem"><img src="{{ asset(\'brand/logo.png\') }}" alt="" style="height:2.4rem;width:auto"><span style="font-weight:700;line-height:1.1;font-size:.95rem">Green Life Knit<br><span style="font-weight:500;color:#0a8a3c;font-size:.8rem;letter-spacing:.08em">COMPOSITE LTD.</span></span></span>')))
            ->brandLogoHeight('2.6rem')
            ->favicon(asset('brand/favicon.png'))
            ->colors([
                // the website's leaf green on buttons and links (shade 600)
                'primary' => array_replace(Color::hex('#0a8a3c'), [
                    500 => Color::convertToOklch('#12a14a'),
                    600 => Color::convertToOklch('#0a8a3c'),
                    700 => Color::convertToOklch('#087232'),
                    800 => Color::convertToOklch('#065a27'),
                ]),
                'gray' => Color::Zinc,
            ])
            ->font('DM Sans')
            ->darkMode(false)
            ->sidebarCollapsibleOnDesktop()
            ->navigationGroups([
                NavigationGroup::make('Inquiries'),
                NavigationGroup::make('Website content'),
                NavigationGroup::make('Pages & settings'),
            ])
            ->navigationItems([
                NavigationItem::make('Open the website')
                    ->url(fn () => config('app.frontend_url'), shouldOpenInNewTab: true)
                    ->icon(Heroicon::OutlinedArrowTopRightOnSquare)
                    ->sort(99),
            ])
            ->renderHook(PanelsRenderHook::HEAD_END, fn () => Blade::render('<style>
                .fi-sidebar-nav-groups { gap: 1.25rem }
                .fi-fieldset > legend { font-weight: 600 }
                .fi-input, .fi-fo-textarea textarea { line-height: 1.6 }
            </style>'))
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->pages([Dashboard::class])
            ->widgets([SiteOverview::class, LatestInquiries::class])
            ->middleware([
                DisableBladeIconComponents::class,
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                ShareErrorsFromSession::class,
                PreventRequestForgery::class,
                AuthenticateSession::class,
                SubstituteBindings::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([Authenticate::class]);
    }
}
