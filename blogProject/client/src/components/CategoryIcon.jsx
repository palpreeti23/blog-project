import React from "react";
import {
  FaBriefcase,
  FaHeartbeat,
  FaLaptopCode,
  FaLeaf,
  FaMusic,
  FaPaintBrush,
  FaPlaneDeparture,
  FaTag,
  FaUtensils,
} from "react-icons/fa";

// The API stores an icon key per category; this turns it into an icon.
const icons = {
  laptop: FaLaptopCode,
  plane: FaPlaneDeparture,
  music: FaMusic,
  heart: FaHeartbeat,
  brush: FaPaintBrush,
  leaf: FaLeaf,
  briefcase: FaBriefcase,
  utensils: FaUtensils,
};

function CategoryIcon({ icon, className = "" }) {
  const Icon = icons[icon] || FaTag;
  return <Icon className={className} aria-hidden="true" />;
}

export default CategoryIcon;
