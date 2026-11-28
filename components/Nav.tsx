"use client";
import Link from 'next/link';
export default function Nav(){const routes=[['today',''],['history','log'],['heatmap','heatmap'],['edging','edging'],['streaks','streaks'],['porn diet','diet'],['journal','journal'],['tags','graph'],['mood','mood'],['gallery','gallery'],['links','links'],['wrapped','wrapped'],['stats','stats'],['settings','settings']];return <nav className="nav" aria-label="Primary">{routes.map(([name,path])=>{const href=`/${path}`+(path?'':'');return <Link key={name} href={href} aria-current={path===''?'page':undefined}>{name}</Link>})}</nav>}
