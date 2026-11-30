import { ArrowRight, BookOpen, FileText } from "lucide-react";
import { Link } from "wouter";
import { SectionTitle, SiteLayout, StatusTag } from "@/components/SiteLayout";

const books = [
  ["01", "You Don’t Know Me — Book I", "The Hollow Road", "The core memoir: childhood, caregiving, Syndal, Cleopatra, the pavement, and the road home.", "draft"],
  ["02", "Hospitality on the Hollow Road", "Care in motion", "A companion text about food, shelter, hospitality, boundaries, and what it means to help without becoming a savior.", "draft"],
  ["03", "She Is My Home", "Cleopatra / the bond", "A source-conscious account of the Belgian Shepherd who moved through every chapter as family, responsibility, and reason.", "draft"],
  ["04", "Life 99", "The long road home", "The name Matthew gives to a life that held 99 roads, problems, places, solutions, and people.", "draft"],
  ["05", "Self-Architecture", "Maders Matrix", "The developing framework of Pulse, Velocity, Presence, interpersonal thermodynamics, and the House.", "draft"],
  ["06", "Being Heard", "The correction record", "A book about voice, memory, AI mishearing, and the work of keeping the record honest.", "draft"],
];

export default function Books() { return <SiteLayout><main className="inner-page"><SectionTitle eyebrow="THE MEMOIRS / THE FRAMEWORK BOOKS" title="A library still being built." intro="The titles below are the map of the work—not a claim that every manuscript is complete, published, or ready for public release." /><div className="book-list">{books.map(([no, title, subtitle, text, status]) => <article className="book-row" key={no}><span className="book-index">{no}</span><div className="book-copy"><p className="eyebrow">{subtitle}</p><h2>{title}</h2><p>{text}</p><StatusTag>{status === "draft" ? "Working manuscript / status open" : status}</StatusTag></div><FileText className="book-icon" size={21} /></article>)}</div><section className="reading-note"><BookOpen size={20} /><div><p className="eyebrow">EDITORIAL RULE</p><h2>“A memoir is allowed to be unfinished in its evidence. It is not allowed to be finished by invention.”</h2><Link className="text-link" href="/archive">See the source classes <ArrowRight size={15} /></Link></div></section></main></SiteLayout>; }
