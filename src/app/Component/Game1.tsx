'use client';

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Denials",
  description: "Game naratif tentang penyangkalan dan realitas.",
};

export default function Game1() {
    return (
        <iframe src="https://itch.io/embed-upload/15686645?color=000000" allowFullScreen={true} width="720" height="480"><a href="https://aabdii.itch.io/denial">Play Denials on itch.io</a></iframe>
    );
}