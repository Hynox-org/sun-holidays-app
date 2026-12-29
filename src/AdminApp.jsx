import React, { useEffect } from "react";
import { SITE_CONFIG } from "./site-config.js";

// Components preserve the approved V17 markup, styles and DOM contracts.

// Existing V17 interaction logic is mounted after React hydration.

export function AdminHeader({ isOwner = false }) {
  return (
    <header>
      <a
        className={"logo brand-logo admin-brand"}
        href={"/"}
        aria-label={"Sun Holidays website"}
      >
        <img
          src={"/media/sun-holidays-logo.png"}
          alt={"Sun Holidays Tours & Travels"}
          width={"1380"}
          height={"650"}
        />
        <span className={"admin-brand-label"}>{"TOUR ADMIN"}</span>
      </a>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <a href={"/"} className={"button outline"}>
          {"View website"}
        </a>
        <form method={"post"} action={"/admin-logout"} style={{ margin: 0 }}>
          <button type={"submit"} className={"button outline"}>
            {"Sign out"}
          </button>
        </form>
      </div>
    </header>
  );
}

export function AdminsectionHeadSection({ isOwner = false }) {
  return (
    <div className={"section-head"}>
      <div>
        <span className={"eyebrow"}>{"PRIVATE OWNER WORKSPACE"}</span>
        <h1>{"Manage your website"}</h1>
        <p>
          {
            "Packages, destination reels and Google reviews. Manage your live website content here."
          }
        </p>
      </div>
      <a className={"button outline"} href={"#videoAdmin"}>
        {"Manage videos"}
      </a>
    </div>
  );
}

export function AdminadminNavSection({ isOwner = false }) {
  return (
    <div className={"admin-nav"}>
      <a className={"button primary"} href={"#packageAdmin"}>
        {"Packages"}
      </a>
      <a className={"button outline"} href={"#videoAdmin"}>
        {"Videos"}
      </a>
      <a className={"button outline"} href={"#reviewAdmin"}>
        {"Google reviews"}
      </a>
    </div>
  );
}

export function AdminpackageAdminSection({ isOwner = false }) {
  return (
    <section id={"packageAdmin"}>
      <div className={"section-head admin-package-head"}>
        <div>
          <h2>{"Tour packages"}</h2>
          <p>
            {
              "Add a new holiday or educational tour, edit details, or archive an old package."
            }
          </p>
        </div>
        <button className={"button primary"} id={"addTour"}>
          {"+ Add package"}
        </button>
      </div>
      <div id={"adminStatus"} role={"status"}>
        {"Loading your tours…"}
      </div>
      <div className={"admin-grid"}>
        <section className={"admin-list"}>
          <h2>{"Tours"}</h2>
          <div id={"adminList"}></div>
        </section>
        <section className={"admin-form"}>
          <h2 id={"formTitle"}>{"Edit tour"}</h2>
          <form id={"tourForm"}>
            <input type={"hidden"} name={"id"} />
            <div className={"fields"}>
              <label>
                {"Tour name"}
                <input name={"name"} required={true} maxLength={"100"} />
              </label>
              <label>
                {"Package category"}
                <select name={"type"}>
                  <optgroup label={"Private holidays"}>
                    <option>{"Leisure Holiday"}</option>
                  </optgroup>
                  <optgroup label={"Educational tours"}>
                    <option>{"College Tour"}</option>
                    <option>{"Industrial Visit"}</option>
                    <option>{"School Trip"}</option>
                  </optgroup>
                  <optgroup label={"Group and other travel"}>
                    <option>{"Corporate Travel"}</option>
                    <option>{"Ticketing"}</option>
                    <option>{"Other"}</option>
                  </optgroup>
                </select>
              </label>
              <label>
                {"Destination"}
                <select name={"region"}>
                  <option>{"Custom / multiple"}</option>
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
                {"Duration"}
                <input
                  name={"duration"}
                  maxLength={"70"}
                  placeholder={"e.g. 3 days / 2 nights"}
                />
              </label>
              <label>
                {"Start date"}
                <input name={"start"} type={"date"} />
              </label>
              <label>
                {"End date"}
                <input name={"end"} type={"date"} />
              </label>
              <label>
                {"Price per person (₹) "}
                <span className={"optional-label"}>{"Optional"}</span>
                <input
                  name={"pricePerPerson"}
                  type={"number"}
                  min={"1"}
                  max={"100000000"}
                  step={"1"}
                  inputMode={"numeric"}
                  placeholder={"e.g. 4999"}
                />
                <small className={"price-hint"} id={"priceHint"}>
                  {"Price on request will display if blank."}
                </small>
              </label>
              <label>
                {"Package listing"}
                <select name={"visible"}>
                  <option value={"true"}>{"Visible on website"}</option>
                  <option value={"false"}>{"Hidden / draft"}</option>
                </select>
              </label>
              <label>
                {"Package content"}
                <select name={"sample"}>
                  <option value={"true"}>
                    {"Sample — pending confirmation"}
                  </option>
                  <option value={"false"}>{"Approved package"}</option>
                </select>
              </label>
            </div>
            <label>
              {"Tour description"}
              <textarea
                name={"description"}
                required={true}
                maxLength={"800"}
                rows={"4"}
              ></textarea>
            </label>
            <label>
              {"Highlights / inclusions"}
              <textarea
                name={"highlights"}
                maxLength={"800"}
                rows={"4"}
                placeholder={"One highlight per line"}
              ></textarea>
            </label>
            <div className={"admin-actions"}>
              <button
                className={"button primary"}
                type={"submit"}
                id={"saveTour"}
              >
                {"Save tour"}
              </button>
              <button
                className={"button outline"}
                type={"button"}
                id={"cancelTour"}
              >
                {"Cancel edits"}
              </button>
              <button
                className={"button danger"}
                type={"button"}
                id={"archiveTour"}
                hidden={true}
              >
                {"Delete package"}
              </button>
              <button
                className={"button outline"}
                type={"button"}
                id={"restoreTour"}
                hidden={true}
              >
                {"Restore package"}
              </button>
            </div>
            <p className={"subnote"}>
              {
                "Changes apply to your live website immediately. Verify actual trip dates, prices and inclusions before publishing."
              }
            </p>
          </form>
        </section>
      </div>
    </section>
  );
}

export function AdminvideoAdminSection({ isOwner = false }) {
  return (
    <section id={"videoAdmin"} className={"admin-content"}>
      <div className={"section-head"}>
        <div>
          <h2>{"Customer reel videos"}</h2>
          <p>
            {
              "Upload vertical MP4 videos (maximum 25 MB per clip). Use only approved customer footage and replace the sample clips when ready."
            }
          </p>
        </div>
      </div>
      <div id={"videoStatus"} role={"status"}>
        {"Loading video slots…"}
      </div>
      <div id={"videoForms"} className={"admin-video-grid"}></div>
    </section>
  );
}

export function AdminreviewAdminSection({ isOwner = false }) {
  return (
    <section id={"reviewAdmin"} className={"admin-content"}>
      <h2>{"Google reviews display"}</h2>
      <p>
        {
          "Enter your verified Google rating, review count and Google Maps link to display them on the website."
        }
      </p>
      <form id={"reviewForm"} className={"admin-form"}>
        <label>
          {"Review display"}
          <select name={"sample"}>
            <option value={"true"}>{"Placeholder (reviews coming soon)"}</option>
            <option value={"false"}>{"Verified Google rating"}</option>
          </select>
        </label>
        <div className={"fields"}>
          <label>
            {"Google rating (1–5)"}
            <input
              name={"rating"}
              type={"number"}
              min={"1"}
              max={"5"}
              step={".1"}
            />
          </label>
          <label>
            {"Number of reviews"}
            <input name={"count"} type={"number"} min={"1"} step={"1"} />
          </label>
        </div>
        <label>
          {"Official Google review / Maps URL"}
          <input
            name={"url"}
            type={"url"}
            placeholder={"https://maps.app.goo.gl/…"}
          />
        </label>
        <button className={"button primary"} type={"submit"}>
          {"Save review display"}
        </button>
        <p id={"reviewStatus"} role={"status"}></p>
      </form>
    </section>
  );
}

export function AdminFooter({ isOwner = false }) {
  return (
    <footer className={"admin-credit"}>
      {"Website management powered by "}
      <a
        href={SITE_CONFIG.credit.url}
        target={"_blank"}
        rel={"noopener noreferrer"}
      >
        {SITE_CONFIG.credit.name}
      </a>
    </footer>
  );
}

export default function AdminApp({ isOwner = false, activate = false }) {
  useEffect(() => {
    if (activate)
      import("../ui/admin.js").catch((error) => {
        console.error("Sun Holidays controller failed", error);
      });
  }, [activate]);
  return (
    <>
      <AdminHeader isOwner={isOwner} />
      <main className={"admin-main"}>
        <AdminsectionHeadSection isOwner={isOwner} />
        <AdminadminNavSection isOwner={isOwner} />
        <AdminpackageAdminSection isOwner={isOwner} />
        <AdminvideoAdminSection isOwner={isOwner} />
        <AdminreviewAdminSection isOwner={isOwner} />
      </main>
      <AdminFooter isOwner={isOwner} />
    </>
  );
}
