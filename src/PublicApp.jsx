import React, { useEffect } from "react";
import { SITE_CONFIG, whatsappUrl } from "./site-config.js";
import { Icon } from "./icons.jsx";
import { HERO_SLIDES } from "./data/site-content.js";

// Components preserve the approved V17 markup, styles and DOM contracts.

// Existing V17 interaction logic is mounted after React hydration.

export function OfferDialog({ isOwner = false }) {
  return (
    <dialog
      className={"offer-dialog"}
      id={"offerDialog"}
      aria-labelledby={"offerTitle"}
    >
      <div className={"offer-photo"} aria-hidden={"true"}></div>
      <div className={"offer-copy"}>
        <button
          type={"button"}
          className={"offer-close"}
          id={"offerClose"}
          aria-label={"Close offer"}
        >
          <Icon name={"close"} size={18} />
        </button>
        <div className={"offer-kicker"}>{"SUN HOLIDAYS · PLAN YOUR TRIP"}</div>
        <div className={"offer-discount"}>
          {"Let’s"}
          <span>{" GO"}</span>
        </div>
        <h2 id={"offerTitle"}>{"Your next escape awaits."}</h2>
        <p>
          {
            "Share your preferred dates, destination and group size for a personalised holiday quote."
          }
        </p>
        <small>
          {"Availability and pricing are confirmed by the Sun Holidays team."}
        </small>
        <a className={"button primary"} href={"/contact"} id={"offerAction"}>
          {"Plan my trip"}
        </a>
        <button type={"button"} className={"offer-skip"} id={"offerSkip"}>
          {"Maybe later"}
        </button>
        <div className={"offer-credit"}>
          {"Powered by "}
          <a
            href={SITE_CONFIG.credit.url}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {SITE_CONFIG.credit.name}
          </a>
        </div>
      </div>
    </dialog>
  );
}

export function Div1({ isOwner = false }) {
  return (
    <div className={"announcement"}>
      <div>
        <a href={SITE_CONFIG.primaryPhoneHref}>
          <Icon name={"phone"} size={14} />
          <span>{SITE_CONFIG.primaryPhone}</span>
        </a>
        <a href={SITE_CONFIG.emailHref}>
          <Icon name={"mail"} size={14} />
          <span>{SITE_CONFIG.email}</span>
        </a>
      </div>
      <span>{SITE_CONFIG.tagline}</span>
    </div>
  );
}

export function SiteHeader({ isOwner = false }) {
  return (
    <header className={"sun-nav"}>
      <a
        className={"logo brand-logo"}
        href={"/"}
        aria-label={"Sun Holidays Tours & Travels home"}
      >
        <img
          src={"/media/sun-holidays-logo.png"}
          alt={"Sun Holidays Tours & Travels"}
          width={"1380"}
          height={"650"}
          fetchpriority={"high"}
        />
      </a>
      <nav aria-label={"Main navigation"}>
        <a href={"/"}>{"Home"}</a>
        <a href={"/about"}>{"About"}</a>
        <div className={"nav-drop"}>
          <button
            id={"packageMenu"}
            aria-expanded={"false"}
            aria-controls={"packageMenuItems"}
          >
            {"Packages "}
            <Icon name={"chevronDown"} size={14} />
          </button>
          <div id={"packageMenuItems"} className={"nav-dropdown"} hidden={true}>
            <a href={"/packages"}>{"All packages"}</a>
            <a href={"/packages?category=domestic"}>{"Domestic holidays"}</a>
            <a href={"/packages?category=education"}>{"Educational tours"}</a>
            <a href={"/packages?category=group"}>{"Corporate & group"}</a>
            <a href={"/packages?category=custom"}>{"Custom trips"}</a>
          </div>
        </div>
        <a href={"/services"}>{"Services"}</a>
        <a href={"/blogs"}>{"Blogs"}</a>
        <a href={"/diary"}>{"Diary"}</a>
        <a href={"/contact"}>{"Contact"}</a>
      </nav>
      <a
        className={"button primary nav-book"}
        href={whatsappUrl(
          `Hi ${SITE_CONFIG.name}! I would like to plan a trip.`,
        )}
        target={"_blank"}
        rel={"noopener noreferrer"}
      >
        {"Book a package"}
      </a>
      <button
        className={"menu-toggle"}
        id={"menuToggle"}
        aria-expanded={"false"}
        aria-controls={"mobileNav"}
        aria-label={"Open navigation"}
      >
        <Icon name={"menu"} size={22} />
      </button>
    </header>
  );
}

export function MobileNav({ isOwner = false }) {
  return (
    <nav id={"mobileNav"} className={"mobile-nav"} hidden={true}>
      <a href={"/"}>{"Home"}</a>
      <a href={"/about"}>{"About us"}</a>
      <a href={"/packages"}>{"All packages"}</a>
      <a href={"/packages?category=domestic"}>{"Domestic holidays"}</a>
      <a href={"/packages?category=education"}>{"Educational tours"}</a>
      <a href={"/packages?category=group"}>{"Corporate & group"}</a>
      <a href={"/services"}>{"Services"}</a>
      <a href={"/blogs"}>{"Blogs"}</a>
      <a href={"/diary"}>{"Diary"}</a>
      <a href={"/contact"}>{"Contact"}</a>
    </nav>
  );
}

export function HeroBannerSection() {
  const first = HERO_SLIDES[0];
  return (
    <section
      id={"heroBanner"}
      className={"hero-banner"}
      aria-label={"Featured travel highlights"}
    >
      <div className={"hero-banner-track"} id={"heroBannerTrack"}>
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={"hero-banner-slide" + (index === 0 ? " active" : "")}
            data-banner-index={index}
            aria-hidden={index === 0 ? "false" : "true"}
          >
            {slide.type === "video" ? (
              <video
                src={slide.src}
                poster={slide.poster}
                muted={true}
                loop={true}
                playsInline={true}
                preload={index === 0 ? "auto" : "metadata"}
                aria-label={slide.alt}
              />
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
              />
            )}
          </div>
        ))}
      </div>
      <div className={"hero-banner-scrim"} aria-hidden={"true"}></div>
      <div className={"hero-banner-content"} id={"heroBannerContent"}>
        <span className={"hero-banner-accent"} id={"heroBannerAccent"}>
          {first.accent}
        </span>
        <h2 className={"hero-banner-title"} id={"heroBannerTitle"}>
          {first.title}
        </h2>
        <p className={"hero-banner-subtitle"} id={"heroBannerSubtitle"}>
          {first.subtitle}
        </p>
      </div>
      <button
        type={"button"}
        id={"bannerPrev"}
        className={"hero-banner-arrow prev"}
        aria-label={"Previous highlight"}
      >
        <Icon name={"chevronLeft"} size={28} />
      </button>
      <button
        type={"button"}
        id={"bannerNext"}
        className={"hero-banner-arrow next"}
        aria-label={"Next highlight"}
      >
        <Icon name={"chevronRight"} size={28} />
      </button>
      <div className={"hero-banner-dots"} id={"heroBannerDots"}>
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type={"button"}
            className={index === 0 ? "active" : ""}
            data-banner-dot={index}
            aria-label={`Show slide ${index + 1}: ${slide.title}`}
            aria-pressed={index === 0 ? "true" : "false"}
          ></button>
        ))}
      </div>
    </section>
  );
}

export function HomeHeroSection({ isOwner = false }) {
  return (
    <section
      className={"hero-v3"}
      id={"homeHero"}
      aria-labelledby={"heroHeading"}
    >
      <div className={"hero-v3-copy"}>
        <span className={"editorial-kicker"}>
          {"SUN HOLIDAYS · TOURS & TRAVELS"}
        </span>
        <h1 id={"heroHeading"}>
          {"India is waiting"}
          <br />
          <em>{"to be explored."}</em>
        </h1>
        <p>
          {"Discover new places, share meaningful moments and travel your way."}
          <br />
          {
            "Curated holidays, campus journeys and personalised group experiences."
          }
        </p>
        <div className={"hero-actions"}>
          <a className={"button primary"} href={"/packages"}>
            {"Explore our packages"}
          </a>
          <a className={"button outline"} href={"/contact"}>
            {"Plan a custom trip"}
          </a>
        </div>
      </div>
      {"\n"}
      <div
        className={"carousel-stage"}
        id={"carouselStage"}
        aria-label={"Destination photography carousel"}
      ></div>
      <div
        className={"journey-strip"}
        aria-label={"Explore by travel experience"}
      >
        <span className={"strip-label"}>{"YOUR NEXT STORY"}</span>
        <a href={"/packages?category=domestic&region=Himachal+Pradesh"}>
          {"Mountain escapes"}
        </a>
        <i></i>
        <a href={"/packages?category=domestic&region=Goa"}>
          {"Coastal breaks"}
        </a>
        <i></i>
        <a href={"/packages?category=education"}>{"Campus journeys"}</a>
        <i></i>
        <a href={"/packages?category=custom"}>{"Tailor-made trips"}</a>
      </div>
      <div className={"carousel-control"}>
        <button id={"slidePrev"} aria-label={"Previous photo"}>
          <Icon name={"chevronLeft"} size={20} />
        </button>
        <span id={"heroLabel"} aria-live={"polite"}>
          {"Dal Lake, Kashmir"}
        </span>
        <button id={"slideNext"} aria-label={"Next photo"}>
          <Icon name={"chevronRight"} size={20} />
        </button>
        <button id={"slidePause"} aria-label={"Pause carousel"}>
          <Icon name={"pause"} size={16} />
        </button>
      </div>
      {"\n"}
    </section>
  );
}

export function CategoryIntroSection({ isOwner = false }) {
  return (
    <section className={"category-intro pad"} id={"categoryIntro"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"CHOOSE YOUR JOURNEY"}</span>
          <h2>{"Travel for every occasion."}</h2>
        </div>
        <p>
          {
            "Find the right trip for your people, your dates and your destination."
          }
        </p>
      </div>
      <div className={"category-tiles"}>
        <a
          className={"category-tile"}
          href={"/packages?category=domestic"}
          style={{ "--photo": "url('/media/kashmir.webp')" }}
        >
          <div>
            <span>{"ESCAPE & EXPLORE"}</span>
            <h3>{"Domestic holidays"}</h3>
            <p>{"Discover India's mountains, coasts and cities."}</p>
            <span className={"tile-link"}>{"Discover holidays"}</span>
          </div>
        </a>
        <a
          className={"category-tile"}
          href={"/packages?category=education"}
          style={{ "--photo": "url('/media/ooty.webp')" }}
        >
          <div>
            <span>{"LEARN & DISCOVER"}</span>
            <h3>{"Educational tours"}</h3>
            <p>{"College tours, school trips and industrial visits."}</p>
            <span className={"tile-link"}>{"Explore educational travel"}</span>
          </div>
        </a>
        <a
          className={"category-tile"}
          href={"/packages?category=group"}
          style={{ "--photo": "url('/media/goa.webp')" }}
        >
          <div>
            <span>{"TRAVEL TOGETHER"}</span>
            <h3>{"Group escapes"}</h3>
            <p>{"Corporate groups and journeys with friends."}</p>
            <span className={"tile-link"}>{"Explore group travel"}</span>
          </div>
        </a>
      </div>
    </section>
  );
}

export function CatalogueSection({ isOwner = false }) {
  return (
    <section id={"catalogue"} className={"pad catalogue"} hidden={true}>
      <div className={"page-title"}>
        <span className={"eyebrow"}>{"FIND YOUR NEXT ADVENTURE"}</span>
        <h1 id={"catalogueTitle"}>{"Explore packages"}</h1>
        <p id={"catalogueSubtitle"}>
          {"Choose a travel style, then select your destination."}
        </p>
      </div>
      <div className={"catalogue-tools"}>
        <label className={"search-field"}>
          <Icon name={"search"} size={17} />
          <input
            id={"packageSearch"}
            type={"search"}
            placeholder={"Search destination, package or keyword"}
            aria-label={"Search packages"}
          />
        </label>
        <label>
          <span>{"Budget"}</span>
          <select id={"budgetFilter"}>
            <option value={""}>{"Any budget"}</option>
            <option value={"under5"}>{"Under ₹5,000"}</option>
            <option value={"5to15"}>{"₹5,000–15,000"}</option>
            <option value={"over15"}>{"Over ₹15,000"}</option>
            <option value={"request"}>{"Price on request"}</option>
          </select>
        </label>
        <label>
          <span>{"Duration"}</span>
          <select id={"durationFilter"}>
            <option value={""}>{"Any duration"}</option>
            <option value={"short"}>{"1–3 days"}</option>
            <option value={"long"}>{"4+ days"}</option>
            <option value={"flex"}>{"Flexible"}</option>
          </select>
        </label>
        <label>
          <span>{"Travel style"}</span>
          <select id={"categoryFilter"}>
            <option value={"all"}>{"All"}</option>
            <option value={"domestic"}>{"Domestic"}</option>
            <option value={"education"}>{"Educational"}</option>
            <option value={"group"}>{"Group"}</option>
            <option value={"custom"}>{"Custom"}</option>
          </select>
        </label>
      </div>
      <div id={"catalogueCrumb"} className={"breadcrumbs"}></div>
      <div id={"catalogueGrid"} className={"catalogue-grid"}>
        <p>{"Loading travel packages…"}</p>
      </div>
      <p className={"subnote"}>
        {
          "Suggested itineraries and travel services. Confirm all prices, dates and inclusions with our team. "
        }
        <span className={"card-credit"}>
          {"Powered by "}
          <a
            href={SITE_CONFIG.credit.url}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {SITE_CONFIG.credit.name}
          </a>
        </span>
      </p>
    </section>
  );
}

export function PackageDetailSection({ isOwner = false }) {
  return (
    <section
      id={"packageDetail"}
      className={"pad package-detail"}
      hidden={true}
    >
      <div id={"detailBody"}>{"Loading package…"}</div>
    </section>
  );
}

export function BlogsSection({ isOwner = false }) {
  return (
    <section id={"blogs"} className={"pad blog-section"} hidden={true}>
      <div className={"page-title"}>
        <span className={"eyebrow"}>{"SUN HOLIDAYS TRAVEL NOTES"}</span>
        <h1>{"Ideas for the journey."}</h1>
        <p>{"Practical guides to help you think through your next trip."}</p>
      </div>
      <div className={"blog-grid"}>
        <article>
          <img
            src={"/media/manali.webp"}
            alt={"Mountain valley"}
            loading={"lazy"}
          />
          <div>
            <span className={"eyebrow"}>{"TRIP PLANNING"}</span>
            <h2>{"Planning a mountain escape"}</h2>
            <p>
              {
                "Start with the season, road access, realistic travel times and accommodation. Keep space for rest and weather changes, and confirm the details with your travel team."
              }
            </p>
          </div>
        </article>
        <article>
          <img src={"/media/ooty.webp"} alt={"Tea gardens"} loading={"lazy"} />
          <div>
            <span className={"eyebrow"}>{"EDUCATIONAL TRAVEL"}</span>
            <h2>{"Organising a college tour"}</h2>
            <p>
              {
                "Agree the learning objective, group size, faculty contact, destination and travel dates. Ask about transport, stay, meals and permissions before booking."
              }
            </p>
          </div>
        </article>
        <article>
          <img
            src={"/media/kerala.webp"}
            alt={"Kerala backwaters"}
            loading={"lazy"}
          />
          <div>
            <span className={"eyebrow"}>{"GROUP HOLIDAYS"}</span>
            <h2>{"Making group trips easier"}</h2>
            <p>
              {
                "Discuss each traveller’s preferences, accessibility needs and budget. A shared itinerary and clear meeting points reduce last-minute confusion."
              }
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function QuickWrapSection({ isOwner = false }) {
  return (
    <div className={"quick-wrap"}>
      <div className={"quick-search"}>
        <div>
          <strong>{"Find a trip"}</strong>
          <small>{"Where would you like to go?"}</small>
        </div>
        <label>
          {"Destination"}
          <select id={"quickRegion"}>
            <option value={""}>{"All destinations"}</option>
            <option>{"Jammu & Kashmir"}</option>
            <option>{"Himachal Pradesh"}</option>
            <option>{"Kerala"}</option>
            <option>{"Goa"}</option>
            <option>{"Tamil Nadu"}</option>
            <option>{"Karnataka"}</option>
          </select>
        </label>
        <label>
          {"Travel style"}
          <select id={"quickType"}>
            <option value={""}>{"All travel styles"}</option>
            <option value={"private"}>{"Private holidays"}</option>
            <option value={"education"}>{"Educational tours"}</option>
            <option value={"group"}>{"Corporate / group"}</option>
          </select>
        </label>
        <button className={"button primary"} id={"quickGo"}>
          {"Find my trip"}
        </button>
      </div>
    </div>
  );
}

export function EducationSection({ isOwner = false }) {
  return (
    <section id={"education"} className={"education pad"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"EDUCATIONAL & GROUP TRAVEL"}</span>
          <h2>{"Learning takes you places."}</h2>
        </div>
        <p>
          {
            "Tell us the purpose of your visit, number of travellers and destination. We’ll discuss a plan suited to your institution or team."
          }
        </p>
      </div>
      <div id={"eduTours"} className={"tours edu-grid"}>
        <p>{"Loading educational tours…"}</p>
      </div>
      <p className={"subnote"}>
        {"Enquire directly on WhatsApp about a specific group tour. "}
        <span className={"card-credit"}>
          {"Powered by "}
          <a
            href={SITE_CONFIG.credit.url}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {SITE_CONFIG.credit.name}
          </a>
        </span>
      </p>
    </section>
  );
}

export function PackagesSection({ isOwner = false }) {
  return (
    <section id={"packages"} className={"pad section"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"HOLIDAYS ACROSS INDIA"}</span>
          <h2>{"Find your kind of escape."}</h2>
        </div>
        <p>
          {
            "Choose from our suggested itineraries or ask us to customise a trip for your dates and group."
          }
        </p>
      </div>
      <div
        className={"filters"}
        id={"filters"}
        aria-label={"Filter private holiday destinations"}
      ></div>
      <div id={"tours"} className={"tours package-grid"}>
        <p>{"Loading holiday packages…"}</p>
      </div>
      <p className={"subnote"}>
        {
          "Suggested itineraries. Confirm dates, inclusions and prices with our team. "
        }
        <span className={"card-credit"}>
          {"Powered by "}
          <a
            href={SITE_CONFIG.credit.url}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {SITE_CONFIG.credit.name}
          </a>
        </span>
      </p>
    </section>
  );
}

export function AboutSection({ isOwner = false }) {
  return (
    <section id={"about"} className={"pad about-section"}>
      {"\n  "}
      <div className={"about-image reveal"}>
        <img
          src={"/media/vagamon.webp"}
          alt={"Green hills and meadows in Vagamon, Kerala"}
          loading={"lazy"}
        />
        <span>{"Vagamon, Kerala"}</span>
      </div>
      {"\n  "}
      <div className={"about-copy reveal"}>
        {"\n    "}
        <span className={"eyebrow"}>{"ABOUT SUN HOLIDAYS"}</span>
        {"\n    "}
        <h2>
          {"Your travel partner,"}
          <br />
          {"from Tamil Nadu to"}
          <br />
          {"destinations across India."}
        </h2>
        {"\n    "}
        <p className={"about-lead"}>
          {
            `${SITE_CONFIG.name} is a tours and travels business based in ${SITE_CONFIG.locationSummary}. We bring together holiday planning, educational travel and group itineraries for travellers with different needs.`
          }
        </p>
        {"\n    "}
        <p>
          {
            "Whether you are organising an industrial visit for students, taking your family on a holiday or planning a trip with colleagues, our team can discuss the destination, transport, accommodation, day-by-day itinerary and budget before you confirm your plans."
          }
        </p>
        {"\n    "}
        <div className={"about-facts"}>
          <div>
            <strong>{"Private holidays"}</strong>
            <span>{"Family, friends & customised trips"}</span>
          </div>
          <div>
            <strong>{"Educational travel"}</strong>
            <span>{"College tours, school trips & industrial visits"}</span>
          </div>
          <div>
            <strong>{"Group travel"}</strong>
            <span>{"Corporate trips & transport enquiries"}</span>
          </div>
        </div>
        {"\n    "}
        <a
          className={"button primary"}
          href={whatsappUrl(
            `Hi ${SITE_CONFIG.name}! I would like to discuss a trip.`,
          )}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Talk to our travel team"}
        </a>
        {"\n  "}
      </div>
      {"\n"}
    </section>
  );
}

export function DestinationsSection({ isOwner = false }) {
  return (
    <section id={"destinations"} className={"destinations pad"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"A COUNTRY TO DISCOVER"}</span>
          <h2>{"So much to see."}</h2>
        </div>
        <p>{"Choose a region to view packages or request a custom trip."}</p>
      </div>
      <div className={"travel-atlas reveal"} id={"travelAtlas"}>
        <div className={"atlas-selector"}>
          <div className={"atlas-heading"}>
            <span className={"atlas-kicker"}>
              <span className={"atlas-dot"}></span>
              {" YOUR TRAVEL ATLAS"}
            </span>
            <h3>
              {"Find a place"}
              <br />
              {"that feels like you."}
            </h3>
            <p>
              {"Choose a region to explore the experience and available trips."}
            </p>
          </div>
          <div
            className={"atlas-list"}
            id={"atlasList"}
            role={"group"}
            aria-label={"Choose your destination"}
          ></div>
        </div>
        <div className={"atlas-scene"} id={"atlasScene"}>
          <div
            className={"atlas-photo"}
            id={"atlasPhoto"}
            style={{ "--photo": "url('/media/kashmir.webp')" }}
          ></div>
          <div className={"atlas-gradient"}></div>
          <div className={"atlas-stamp"}>
            <span>{"INDIA"}</span>
            <strong>{"SH"}</strong>
            <small>{"TRAVEL ATLAS"}</small>
          </div>
          <div className={"atlas-caption"}>
            <span id={"atlasTag"}>{"MOUNTAIN & LAKE ESCAPES"}</span>
            <h3 id={"atlasName"}>{"Kashmir"}</h3>
            <p id={"atlasDescription"}>
              {"Lakes, alpine valleys and mountain escapes."}
            </p>
            <div className={"atlas-actions"}>
              <a
                className={"button primary"}
                id={"atlasLink"}
                href={"/packages?category=domestic&region=Jammu+%26+Kashmir"}
              >
                {"Explore packages"}
              </a>
              <span id={"atlasCount"}>{"View available trips"}</span>
            </div>
          </div>
          <div className={"atlas-navigation"}>
            <button id={"atlasPrev"} aria-label={"Previous destination"}>
              <Icon name={"chevronLeft"} size={22} />
            </button>
            <button id={"atlasNext"} aria-label={"Next destination"}>
              <Icon name={"chevronRight"} size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhySection({ isOwner = false }) {
  return (
    <section id={"why"} className={"pad journey-section"}>
      <div className={"journey-visual reveal"}>
        <img
          src={"/media/manali.webp"}
          alt={"The Beas River and green Himalayan mountains near Manali"}
          loading={"lazy"}
        />
        <div className={"journey-visual-overlay"}></div>
        <div className={"journey-caption"}>
          <span>{"Every journey starts somewhere."}</span>
          <strong>
            {"Go where your"}
            <br />
            {"heart takes you."}
          </strong>
          <small>{"Kullu Valley, Himachal Pradesh"}</small>
        </div>
        <div className={"journey-mini"}>
          <img
            src={"/media/kerala.webp"}
            alt={"Houseboats in the Alappuzha backwaters"}
            loading={"lazy"}
          />
          <span>{"Kerala escapes"}</span>
        </div>
      </div>
      <div className={"journey-copy"}>
        <span className={"eyebrow reveal"}>{"TRAVEL MADE SIMPLE"}</span>
        <h2 className={"reveal"}>
          {"From your first idea"}
          <br />
          {"to your next escape."}
        </h2>
        <p className={"journey-intro reveal"}>
          {
            "Share the basics with us. We can work through the itinerary, travel arrangements and booking details together."
          }
        </p>
        <ol className={"journey-timeline"}>
          <li className={"reveal"}>
            <span className={"journey-step"}>{"1"}</span>
            <div>
              <h3>{"Choose your experience"}</h3>
              <p>
                {
                  "Pick a package or share your own destination, preferred dates and group size."
                }
              </p>
            </div>
          </li>
          <li className={"reveal"}>
            <span className={"journey-step"}>{"2"}</span>
            <div>
              <h3>{"Personalise your trip"}</h3>
              <p>
                {
                  "Discuss your itinerary, transport, stay and budget directly with our travel team."
                }
              </p>
            </div>
          </li>
          <li className={"reveal"}>
            <span className={"journey-step"}>{"3"}</span>
            <div>
              <h3>{"Confirm and get travelling"}</h3>
              <p>
                {
                  "Finalise the arrangements, check the details and look forward to your journey."
                }
              </p>
            </div>
          </li>
        </ol>
        <div className={"journey-actions reveal"}>
          <a href={"/packages?category=domestic"} className={"button primary"}>
            {"Find your package"}
          </a>
          <a
            href={whatsappUrl(
              `Hi ${SITE_CONFIG.name}! I would like help planning a trip.`,
            )}
            target={"_blank"}
            rel={"noopener noreferrer"}
            className={"button outline"}
          >
            {"Chat on WhatsApp"}
          </a>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection({ isOwner = false }) {
  return (
    <section id={"reviews"} className={"review-wrap pad"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"TRAVELLER FEEDBACK"}</span>
          <h2>{"What travellers say."}</h2>
        </div>
        <p>{"Verified customer reviews will be added before launch."}</p>
      </div>
      <div className={"google-review-badge"} id={"googleReview"}>
        <span className={"google-word"}>{"Google reviews"}</span>
        <span className={"stars"} aria-label={"Sample star design"}>
          <Icon name={"star"} size={19} fill={"currentColor"} strokeWidth={1.8} />
          <Icon name={"star"} size={19} fill={"currentColor"} strokeWidth={1.8} />
          <Icon name={"star"} size={19} fill={"currentColor"} strokeWidth={1.8} />
          <Icon name={"star"} size={19} fill={"currentColor"} strokeWidth={1.8} />
          <Icon name={"star"} size={19} fill={"currentColor"} strokeWidth={1.8} />
        </span>
        <strong>{"Verified reviews coming soon"}</strong>
        <small>{"Ask our team for recent traveller feedback"}</small>
      </div>
      <div className={"review-grid"}>
        <article className={"review"}>
          <span className={"demo-label"}>{"Sample review space"}</span>
          <h3>{"Family holidays"}</h3>
          <p>
            {"Family traveller feedback and trip details will appear here."}
          </p>
          <small>{"Customer name · Trip destination"}</small>
        </article>
        <article className={"review"}>
          <span className={"demo-label"}>{"Sample review space"}</span>
          <h3>{"College tours"}</h3>
          <p>{"Student or faculty feedback will appear here."}</p>
          <small>{"Institution · Travel date"}</small>
        </article>
        <article className={"review"}>
          <span className={"demo-label"}>{"Sample review space"}</span>
          <h3>{"Industrial visits"}</h3>
          <p>{"Feedback from group organisers will appear here."}</p>
          <small>{"Group organiser · Visit location"}</small>
        </article>
      </div>
    </section>
  );
}

export function StoriesSection({ isOwner = false }) {
  return (
    <section id={"stories"} className={"stories pad"}>
      <div className={"section-head"}>
        <div>
          <span className={"eyebrow"}>{"TRAVEL FILMS"}</span>
          <h2>{"Watch the journey."}</h2>
        </div>
        <p>
          {
            "A glimpse of the places to explore. Sample destination films, with customer travel videos to be added."
          }
        </p>
      </div>
      <div className={"video-grid"} id={"videoGrid"}>
        <article className={"video-card"}>
          <video
            controls={true}
            playsInline={true}
            preload={"none"}
            poster={"/media/kashmir.webp"}
            aria-label={"Sample destination montage"}
          >
            <source src={"/media/north.mp4"} type={"video/mp4"} />
          </video>
          <div>
            <span className={"demo-label"}>{"Sample destination reel"}</span>
            <h3>{"Mountain escapes"}</h3>
            <p>{"Replace with a real customer trip video."}</p>
          </div>
        </article>
        <article className={"video-card"}>
          <video
            controls={true}
            playsInline={true}
            preload={"none"}
            poster={"/media/goa.webp"}
            aria-label={"Sample South India montage"}
          >
            <source src={"/media/south.mp4"} type={"video/mp4"} />
          </video>
          <div>
            <span className={"demo-label"}>{"Sample destination reel"}</span>
            <h3>{"South India getaways"}</h3>
            <p>
              {"Replace with an approved holiday or educational tour video."}
            </p>
          </div>
        </article>
        <article className={"video-card placeholder-video"}>
          <div className={"video-placeholder"}>
            <Icon name={"play"} size={34} fill={"currentColor"} strokeWidth={1.5} />
            <small>{"Customer video space"}</small>
          </div>
          <div>
            <span className={"demo-label"}>{"Coming soon"}</span>
            <h3>{"Campus travel stories"}</h3>
            <p>
              {
                "Reserve this space for a verified college or school testimonial."
              }
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function EnquirySection({ isOwner = false }) {
  return (
    <section id={"enquiry"} className={"enquiry pad"}>
      <div>
        <span className={"eyebrow"}>{"CONTACT SUN HOLIDAYS"}</span>
        <h2>
          {"Let’s plan your"}
          <br />
          {"next trip."}
        </h2>
        <p>
          {
            "Tell us where you want to go, your travel dates and group size. We’ll help you put together a personalised itinerary."
          }
        </p>
        <div className={"contact"}>
          {SITE_CONFIG.phones.map((phone) => (
            <a key={phone.href} href={phone.href}>
              {phone.label}
            </a>
          ))}
          <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
          <span>{SITE_CONFIG.address}</span>
        </div>
      </div>
      <form id={"enquiryForm"}>
        <div className={"fields"}>
          <label>
            {"Your name"}
            <input
              name={"name"}
              placeholder={"Full name"}
              required={true}
              maxLength={"100"}
            />
          </label>
          <label>
            {"Phone (optional)"}
            <input
              name={"phone"}
              placeholder={"Mobile number"}
              type={"tel"}
              maxLength={"30"}
            />
          </label>
          <label>
            {"Travel type"}
            <select name={"type"} id={"enquiryType"}>
              <option>{"College Tour"}</option>
              <option>{"Industrial Visit"}</option>
              <option>{"School Trip"}</option>
              <option>{"Corporate Travel"}</option>
              <option>{"Leisure Holiday"}</option>
              <option>{"Ticketing"}</option>
              <option>{"Other"}</option>
            </select>
          </label>
          <label>
            {"Destination"}
            <select name={"region"} id={"enquiryRegion"}>
              <option>{"Not decided"}</option>
              <option>{"Tamil Nadu"}</option>
              <option>{"Kerala"}</option>
              <option>{"Karnataka"}</option>
              <option>{"Jammu & Kashmir"}</option>
              <option>{"Himachal Pradesh"}</option>
              <option>{"Goa"}</option>
              <option>{"Other"}</option>
            </select>
          </label>
          <label>
            {"Preferred date"}
            <input name={"date"} type={"date"} />
          </label>
          <label>
            {"Group size"}
            <input
              name={"size"}
              type={"number"}
              min={"1"}
              max={"5000"}
              placeholder={"e.g. 30"}
            />
          </label>
        </div>
        <label>
          {"Additional details"}
          <textarea
            name={"details"}
            rows={"3"}
            maxLength={"700"}
            placeholder={"Tell us a little about your plans"}
          ></textarea>
        </label>
        <button className={"button warm"} type={"submit"}>
          {"Preview enquiry"}
        </button>
        <div id={"enquiryPreview"} hidden={true}>
          <h3>{"Review your message"}</h3>
          <textarea
            rows={"7"}
            id={"enquiryMessage"}
            aria-label={"Editable WhatsApp draft"}
          ></textarea>
          <a
            id={"waLink"}
            className={"button primary"}
            href={"#"}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {"Open WhatsApp draft"}
          </a>
          <p className={"subnote"}>
            {
              "No message is sent automatically. Review and send your enquiry directly on WhatsApp."
            }
          </p>
        </div>
        <div className={"enquiry-credit"}>
          {"Enquiry experience powered by "}
          <a
            href={SITE_CONFIG.credit.url}
            target={"_blank"}
            rel={"noopener noreferrer"}
          >
            {SITE_CONFIG.credit.name}
          </a>
        </div>
      </form>
    </section>
  );
}

export function SiteFooter({ isOwner = false }) {
  return (
    <footer>
      <a
        className={"logo small brand-logo"}
        href={"/"}
        aria-label={"Sun Holidays Tours & Travels home"}
      >
        <img
          src={"/media/sun-holidays-logo.png"}
          alt={"Sun Holidays Tours & Travels"}
          width={"1380"}
          height={"650"}
          loading={"lazy"}
        />
      </a>
      <span>
        {"Designed & developed by "}
        <a
          className={"footer-hynox"}
          href={SITE_CONFIG.credit.url}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {SITE_CONFIG.credit.name}
        </a>
      </span>
      <div>
        <a href={"/about"}>{"About us"}</a>
        {" · "}
        <a href={"/packages"}>{"Packages"}</a>
        {" · "}
        <a href={"/services"}>{"Services"}</a>
        {" · "}
        <a href={"/diary"}>{"Diary"}</a>
        {" · "}
        <a href={"/blogs"}>{"Blogs"}</a>
        {" · "}
        <a href={"/contact"}>{"Contact"}</a>
        {" · "}
        <a href={"/media/credits.html"}>{"Photo credits"}</a>
      </div>
    </footer>
  );
}

export function MobileEnquiry({ isOwner = false }) {
  return (
    <a className={"mobile-enquiry"} href={"/contact"}>
      {"Enquire about your trip"}
    </a>
  );
}

export function OfferFloatingButton() {
  return (
    <button
      type={"button"}
      id={"offerTrigger"}
      className={"offer-fab"}
      aria-haspopup={"dialog"}
      aria-controls={"offerDialog"}
      aria-expanded={"false"}
      aria-label={"Plan your trip"}
    >
      <Icon name={"send"} size={18} />
      <span className={"offer-fab-label"}>{"Plan trip"}</span>
    </button>
  );
}

export function WhatsAppFloatingButton() {
  return (
    <a
      href={whatsappUrl(
        `Hi ${SITE_CONFIG.name}! I would like to plan a trip.`,
      )}
      target={"_blank"}
      rel={"noopener noreferrer"}
      className={"wa-fab"}
      aria-label={"Chat on WhatsApp"}
      title={"Chat on WhatsApp"}
    >
      <svg
        width={"28"}
        height={"28"}
        viewBox={"0 0 24 24"}
        fill={"currentColor"}
        aria-hidden={"true"}
      >
        <path
          d={
            "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
          }
        />
      </svg>
    </a>
  );
}

export default function PublicApp({ isOwner = false, activate = false }) {
  useEffect(() => {
    if (activate)
      import("../ui/app.js").catch((error) => {
        console.error("Sun Holidays controller failed", error);
      });
  }, [activate]);
  return (
    <>
      <OfferDialog isOwner={isOwner} />
      <Div1 isOwner={isOwner} />
      <SiteHeader isOwner={isOwner} />
      <MobileNav isOwner={isOwner} />
      <main>
        <HeroBannerSection />
        <HomeHeroSection isOwner={isOwner} />
        <CategoryIntroSection isOwner={isOwner} />
        <CatalogueSection isOwner={isOwner} />
        <PackageDetailSection isOwner={isOwner} />
        <BlogsSection isOwner={isOwner} />
        <QuickWrapSection isOwner={isOwner} />
        <EducationSection isOwner={isOwner} />
        <PackagesSection isOwner={isOwner} />
        <AboutSection isOwner={isOwner} />
        <DestinationsSection isOwner={isOwner} />
        <WhySection isOwner={isOwner} />
        <ReviewsSection isOwner={isOwner} />
        <StoriesSection isOwner={isOwner} />
        <EnquirySection isOwner={isOwner} />
      </main>
      <SiteFooter isOwner={isOwner} />
      <MobileEnquiry isOwner={isOwner} />
      <WhatsAppFloatingButton />
      <OfferFloatingButton />
    </>
  );
}
