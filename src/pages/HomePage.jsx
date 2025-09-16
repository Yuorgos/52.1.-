import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setPosts } from "../features/posts/model/postsSlice";

const initialPosts = [
  {
    id: 1,
    title: "История Лиги чемпионов УЕФА",
    text: "Лига чемпионов УЕФА — главный клубный турнир Европы, основанный в 1955 году как Кубок европейских чемпионов. В 1992 году турнир был переименован и получил современный формат с групповым этапом и плей-офф. За десятилетия Лига чемпионов стала символом футбольного мастерства и престижности."
  },
  {
    id: 2,
    title: "Финалы Лиги чемпионов УЕФА",
    text: "Финалы Лиги чемпионов — это всегда грандиозные события, собирающие миллионы зрителей по всему миру. В финалах встречались лучшие клубы Европы, а матчи часто становились легендарными благодаря драматическим развязкам и ярким моментам."
  },
  {
    id: 3,
    title: "Лучшие бомбардиры Лиги чемпионов",
    text: "Среди лучших бомбардиров турнира — Криштиану Роналду, Лионель Месси, Роберт Левандовски и другие звезды. Их голы не только приносили победы клубам, но и становились украшением турнира, а рекорды — предметом гордости для болельщиков."
  },
  {
    id: 4,
    title: "Самые титулованные клубы Лиги чемпионов",
    text: "Реал Мадрид — абсолютный рекордсмен по количеству побед в Лиге чемпионов. Также в числе самых успешных клубов — Милан, Ливерпуль, Бавария и Барселона. Их успехи — результат долгой истории, выдающихся игроков и тренеров."
  },
  {
    id: 5,
    title: "Рекорды Лиги чемпионов УЕФА",
    text: "В Лиге чемпионов установлено множество рекордов: по количеству голов, побед, участий в финалах и других показателей. Турнир постоянно обновляет статистику, а новые рекорды становятся частью футбольной истории."
  },
  {
    id: 6,
    title: "Формат турнира Лиги чемпионов",
    text: "Турнир начинается с квалификации, затем команды проходят групповой этап, после чего лучшие выходят в плей-офф. Финал проводится на нейтральном стадионе, а победитель получает престижный трофей и право называться лучшим клубом Европы."
  },
  {
    id: 7,
    title: "Знаменитые матчи Лиги чемпионов",
    text: "В истории турнира были матчи, которые навсегда остались в памяти болельщиков: камбэк Ливерпуля в финале 2005 года, победа Манчестер Юнайтед в 1999-м, разгром Барселоны над ПСЖ и многие другие."
  },
  {
    id: 8,
    title: "Трофей Лиги чемпионов УЕФА",
  text: "Кубок Лиги чемпионов — один из самых узнаваемых футбольных трофеев. Его называют 'Ушастым' из-за формы ручек. Клуб, выигравший турнир пять раз, получает право навсегда оставить оригинал трофея у себя."
  },
  {
    id: 9,
    title: "Символическая сборная Лиги чемпионов",
    text: "Каждый год УЕФА выбирает символическую сборную турнира, куда входят лучшие игроки сезона. В неё попадали такие звёзды, как Зидан, Роналду, Месси, Лам, Касильяс и другие."
  },
  {
    id: 10,
    title: "Трансляции Лиги чемпионов",
    text: "Лига чемпионов транслируется по всему миру, а права на показ приобретают крупнейшие телеканалы. Благодаря этому турнир смотрят миллионы зрителей, а атмосфера матчей ощущается даже на расстоянии."
  }
];


const HomePage = () => {
  const posts = useSelector((state) => state.posts.posts);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  React.useEffect(() => {
    if (!posts.length) {
      dispatch(setPosts(initialPosts));
    }
  }, [dispatch, posts.length]);

  const handleAdd = () => {
    if (title && text) {
      dispatch(setPosts([...posts, { id: Date.now(), title, text }]));
      setTitle("");
      setText("");
    }
  };

  const handleDelete = (id) => {
    dispatch(setPosts(posts.filter((p) => p.id !== id)));
    if (selectedPost && selectedPost.id === id) setSelectedPost(null);
  };

  const handleSelect = (post) => {
    setSelectedPost(post);
  };

  return (
    <div className="blog-bg" style={{ padding: 20 }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: 0 }}>
        <span role="img" aria-label="football">⚽</span> Блог Лиги Чемпионов
      </h1>
      <p>Публикуйте свои футбольные статьи или читайте материалы других болельщиков!</p>
      <h2><span role="img" aria-label="add">📝</span> Добавить новую статью</h2>
      <input
        type="text"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: 8 }}
      />
      <textarea
        placeholder="Текст статьи"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", height: 120, marginBottom: 8 }}
      />
      <button onClick={handleAdd}>Добавить</button>
      <h2 style={{ marginTop: 32 }}><span role="img" aria-label="list">🗂️</span> Список статей</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: 8 }}>
            <a
              href="#"
              style={{ fontWeight: "bold", color: selectedPost && selectedPost.id === post.id ? "#0077ff" : "inherit" }}
              onClick={() => handleSelect(post)}
            >{post.title}</a>
            <button
              style={{ marginLeft: 8, background: "#f33", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
              onClick={() => handleDelete(post.id)}
            >✖</button>
          </li>
        ))}
      </ul>
      {selectedPost && (
        <div className="post-details">
          <h3>{selectedPost.title}</h3>
          <p>{selectedPost.text}</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
