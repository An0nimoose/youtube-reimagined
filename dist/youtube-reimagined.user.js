// ==UserScript==
// @name         YouTube Reimagined
// @namespace    http://tampermonkey.net/
// @version      0.1
// @author       You
// @description  A custom UI for YouTube.
// @license      ISC
// @match        https://www.youtube.com/*
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function () {
	'use strict';

	const d=new Set;const importCSS = async e=>{d.has(e)||(d.add(e),(t=>{typeof GM_addStyle=="function"?GM_addStyle(t):document.head.appendChild(document.createElement("style")).append(t);})(e));};

	const mainScss = "body{border:5px solid red!important}";
	importCSS(mainScss);
	console.log("YouTube Reimagined script loaded!");

})();