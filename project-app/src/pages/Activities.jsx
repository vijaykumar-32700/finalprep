import React, { useState, useEffect } from "react";
import EventList from "../components/EventList";
import SearchFilter from "../components/SearchFilter";
import Loader from "../components/Loader";
import "../styles/pages.css";

const Activities = () => {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated fetch
    setTimeout(() => {
      const data = [
        { id: 1, title: "Football Tournament", description: "Inter-departmental sports event", date: "2025-11-15" },
        { id: 2, title: "Tech Symposium", description: "Showcase of student innovations", date: "2025-12-01" },
      ];
      setEvents(data);
      setFiltered(data);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (term) => {
    setFiltered(events.filter((e) => e.title.toLowerCase().includes(term.toLowerCase())));
  };

  return (
    <section className="activities-page">
      <h2>Upcoming Activities</h2>
      <SearchFilter onSearch={handleSearch} />
      {loading ? <Loader /> : <EventList events={filtered} />}
    </section>
  );
};

export default Activities;