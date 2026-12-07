import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./app.css";
import { mount } from "svelte";
import { initTheme } from "@emdzej/bimmerz-ui";
import Gallery from "./Gallery.svelte";

initTheme("bimmerz-gallery.theme");
mount(Gallery, { target: document.getElementById("app")! });
