const db = require("../db/connection");

function list() {
  return db("theaters as t")
    .leftJoin("movies_theaters as mt", "t.theater_id", "mt.theater_id")
    .leftJoin("movies as m", "mt.movie_id", "m.movie_id")
    .select(
      "t.theater_id",
      "t.name",
      "t.address_line_1",
      "t.address_line_2",
      "t.city",
      "t.state",
      "t.zip",
      "m.movie_id",
      "m.title",
      "m.runtime_in_minutes",
      "m.rating",
      "m.description",
      "m.image_url",
      "mt.is_showing"
    )
    .then((rows) => {
      const byTheater = new Map();
      for (const r of rows) {
        if (!byTheater.has(r.theater_id)) {
          byTheater.set(r.theater_id, {
            theater_id: r.theater_id,
            name: r.name,
            address_line_1: r.address_line_1,
            address_line_2: r.address_line_2,
            city: r.city,
            state: r.state,
            zip: r.zip,
            movies: [],
          });
        }
        if (r.movie_id) {
          byTheater.get(r.theater_id).movies.push({
            movie_id: r.movie_id,
            title: r.title,
            runtime_in_minutes: r.runtime_in_minutes,
            rating: r.rating,
            description: r.description,
            image_url: r.image_url,
            is_showing: r.is_showing,
          });
        }
      }
      return Array.from(byTheater.values());
    });
}

module.exports = { list };
