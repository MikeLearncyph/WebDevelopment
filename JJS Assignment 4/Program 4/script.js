'use strict';

const form = document.querySelector('form');
const results = document.querySelector('#results');

form.addEventListener('submit', async function (evt) {
  evt.preventDefault();

  const query = document.querySelector('#query').value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
    const tvShows = await response.json();

    results.innerHTML = '';

    for (const tvShow of tvShows) {
      const article = document.createElement('article');

      const h2 = document.createElement('h2');
      h2.textContent = tvShow.show.name;

      const link = document.createElement('a');
      link.href = tvShow.show.url;
      link.target = '_blank';
      link.textContent = tvShow.show.url;

      const img = document.createElement('img');
      img.src = tvShow.show.image?.medium || 'https://placehold.co/210x295?text=Not%20Found';
      img.alt = tvShow.show.name;

      const summary = document.createElement('div');
      summary.innerHTML = tvShow.show.summary || '';

      article.append(h2, link, img, summary);
      results.appendChild(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});