"use client";

import { useState } from "react";
import { chime } from "@/features/sound/sound";

export default function Horizon() {
  const [night, setNight] = useState(false);
  return (
    <div className="horizon" data-night={night}>
      <svg className="panorama" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <g className="stars" fill="#fff3cc">
          {[65,168,312,478,543,634,710,752,883,1045,1113,1274,1380].map((x,i) =>
            <path key={x} transform={"translate("+x+" "+(21 + i*37%98)+")"} d="M0-5 1-1 4 0 1 1 0 5-1 1-4 0-1-1Z"/>)}
        </g>
        <circle className="sun" cx="587" cy="100" r="52" fill="#df7543"/>
        <path className="moon" fill="#ffebba" d="M582 50a38 38 0 1 0 39 51 36 36 0 0 1-39-51Z"/>
        <g className="clouds" fill="#fffdf4">
          <path d="M122 85q5-12 41-10 24-29 62-4 51-2 68 14ZM652 84q17-9 40-8 16-17 47-3 36 1 48 11ZM990 55q25-9 52-7 39-32 65-1 39-5 78 8Z"/>
        </g>
        <path className="far" d="M0 107 143 63 235 98 359 73 523 124 621 105 693 135 814 101 934 58 1023 94 1114 75 1190 118 1345 73 1440 86V260H0Z"/>
        <path className="middle" d="M0 119 185 152 336 108 385 118 458 83 537 133 604 151 732 141 822 109 895 142 995 120 1123 157 1305 89 1440 133V260H0Z"/>
        <path fill="#56816c" d="M0 158Q130 118 244 151T529 174Q676 194 839 143T1175 162Q1305 182 1440 133V260H0Z"/>
        <g stroke="#15382f" strokeWidth="2" strokeLinejoin="round">
          <path d="M496 121Q592 167 671 119Q786 158 900 108Q994 163 1060 110" fill="none"/>
          <path d="M496 116V171M671 111V171M900 102V164M1060 104V174" strokeWidth="4"/>
          {[[505,146], [582,131], [642,142], [780,139], [924,117], [1005,131]].map(([x,y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path fill="#e7c58c" d="M0 0H49V66H0Z"/>
              <path fill="#b54629" d="M-8 1Q1 0 8-14H41Q48 0 57 1L52 5H-3Z"/>
              <path fill="#15382f" d="M-3 20H52L56 25H-7Z"/>
              <path fill="#345653" d="M6 8H43V17H6ZM6 29H43V39H6Z"/>
              <path className="lamp" fill="#ffdf83" stroke="none" d="M7 9H17V16H7ZM31 9H42V16H31ZM20 30H29V38H20Z"/>
              <path d="M18 8V17M30 8V17M18 29V39M30 29V39"/>
            </g>
          ))}
        </g>
        <path fill="#234e43" d="M0 143Q160 128 400 185T808 174Q977 120 1123 177T1440 143V260H0Z"/>
        <g transform="translate(705 117)" stroke="#15382f" strokeWidth="4" strokeLinejoin="round">
          <path d="M4 73 18 7H39L54 73M11 43 47 70M46 43 11 70M9 42H47M28 0V-33" fill="none"/>
          <path d="M28-33 56-26 28-20Z" fill="#b43d21" strokeWidth="2"/>
          <path d="M4 0H52V25H4Z" fill="#f1cc87"/>
          <path d="M-9 2Q6 0 15-13H41Q51 0 65 2L60 5H-5ZM-2 25H58V30H-2Z" fill="#15382f"/>
          <path d="M17 0V24M28 0V24M40 0V24"/>
          <path className="lamp" fill="#fff7aa" stroke="none" d="M19 5H26V22H19ZM30 5H38V22H30Z"/>
        </g>
        <path fill="#15382f" d="M0 181Q179 138 348 202T720 185Q832 160 948 196T1190 195Q1324 120 1440 163V260H0Z"/>
        <path d="M751 185C843 197 647 205 690 220S932 239 864 265" fill="none" stroke="#edc680" strokeWidth="3" strokeDasharray="9 7"/>
        {[60,118,176,260,404,452,482,528,620,824,858,892,968,1172,1206,1235,1355].map((x,i) =>
          <path key={x} fill="#15382f" transform={"translate("+x+" "+(x<275 || x>1130?186:207)+") scale(" + (.55+i*7%10/12) + ")"}
            d="M0-87-16-47-9-50-23-25-14-28-30-3-4-6-4 10H4V-6L30-3 14-28 23-25 9-50 16-47Z"/>)}
      </svg>
      <button type="button" aria-label="Night landscape" aria-pressed={night}
        onClick={() => { setNight(!night); chime(night ? 660 : 330); }}>
        <span aria-hidden>{night ? "☀" : "☾"}</span> {night ? "Show daylight" : "Show night"}
      </button>
    </div>
  );
}
