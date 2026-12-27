<?php

namespace App\Support;

/** The editable page sections: key in the website's content -> [admin group, label, help text]. */
class Sections
{
    public const DEFINITIONS = [
        'company' => ['Site-wide', 'Company info, logo & contacts', 'Company name, logo and its two text lines, favicon, phone, email, offices, map location, export markets and the company profile PDF. Used in the header, footer, contact page and search results.'],
        'nav' => ['Site-wide', 'Main menu', 'Menu items in the header, the mobile menu and the footer. `to` is the page link, e.g. /about.'],
        'stats' => ['Site-wide', 'Key numbers', 'The four numbers under the home page video and on the About page.'],
        'header' => ['Site-wide', 'Header', 'Inquiry button and the profile link in the top bar.'],
        'footer' => ['Site-wide', 'Footer', 'Footer text, column titles, the large background word and the copyright line.'],
        'cta' => ['Site-wide', 'Inquiry band (bottom of pages)', 'The green band with a button that sits at the bottom of most pages.'],
        'seo' => ['Site-wide', 'Search engines & sharing', 'Site name used in browser tabs, the default description and the picture shown when a link is shared.'],
        'labels' => ['Site-wide', 'Small labels', 'Breadcrumb, menu, video and photo-viewer labels (mostly read by screen readers).'],
        'errorPage' => ['Site-wide', 'Page not found', 'What visitors see on a broken link.'],

        'home' => ['Pages', 'Home page', 'Video hero, introduction, capacity tiles, the eight-step process, products, sustainability band, certifications, clients and leadership headings.'],
        'about' => ['Pages', 'About page', 'Story, timeline, vision, mission, strengths, values and the leadership headings. People are edited under Website content > People.'],
        'facilities' => ['Pages', 'Facilities page', 'Page header, table labels and "Company at a glance". The units themselves are under Website content > Factory units.'],
        'productsPage' => ['Pages', 'Products page', 'Page header, gallery buttons and the fabrics section. Photos are under Website content > Products.'],
        'sustainability' => ['Pages', 'Sustainability page', 'Three pillars, certifications heading, ETP, guiding principles and welfare. Certificate logos are under Website content > Certifications.'],
        'contact' => ['Pages', 'Contact page', 'Page header, inquiry form labels and messages, map title and the profile card.'],
    ];
}
