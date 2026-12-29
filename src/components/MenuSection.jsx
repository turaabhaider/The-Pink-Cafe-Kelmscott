import React from "react";
import { Clock } from "lucide-react";
import {
  brunchFavourites,
  burgersAndMore,
  extrasMenu,
} from "../data/menuData";

function MenuRow({ item }) {
  return (
    <div className="py-4 border-b border-pinkbrand/25 last:border-b-0 flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-serif text-lg font-bold text-cocoa">{item.name}</h4>
        <span className="text-sm font-bold text-pinkbrand-deep shrink-0">
          {item.price}
        </span>
      </div>
      <p className="text-sm text-cocoa/80 leading-relaxed">{item.description}</p>
    </div>
  );
}

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 lg:py-28 bg-pinkbrand-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="font-script text-4xl text-pinkbrand-deep">
            All Day Brunch
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-cocoa">
            Full Digital Menu
          </h2>
        </div>

        {/* Two-column menu on desktop */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-3xl bg-white border border-pinkbrand/45 p-7 sm:p-9 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-cocoa pb-3 mb-2 border-b-2 border-pinkbrand">
              Breakfast &amp; Brunch Favourites
            </h3>
            <div>
              {brunchFavourites.map((item) => (
                <MenuRow key={item.name} item={item} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-pinkbrand/45 p-7 sm:p-9 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-cocoa pb-3 mb-2 border-b-2 border-pinkbrand">
              Burgers, Salads &amp; Other Favourites
            </h3>
            <div>
              {burgersAndMore.map((item) => (
                <MenuRow key={item.name} item={item} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white border border-pinkbrand/50 text-sm font-semibold text-cocoa w-fit mx-auto shadow-sm">
          <Clock className="w-4 h-4 text-pinkbrand-deep" />
          <span>Kitchen closes at 2PM.</span>
        </div>

        {/* Extras Card */}
        <div className="max-w-3xl mx-auto rounded-3xl bg-white border-2 border-pinkbrand/50 p-7 sm:p-9 shadow-sm">
          <h3 className="font-serif text-2xl font-bold text-cocoa mb-5 text-center">
            Extras
          </h3>
          <ul className="divide-y divide-pinkbrand/25">
            {extrasMenu.map((extra) => (
              <li
                key={extra.name}
                className="py-3 flex items-center justify-between gap-4 text-sm"
              >
                <span className="font-medium text-cocoa">{extra.name}</span>
                <span className="font-bold text-pinkbrand-deep shrink-0">
                  {extra.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}