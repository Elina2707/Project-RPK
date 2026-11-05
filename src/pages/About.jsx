import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="about-paw"></span>

        <h1>О системе учёта учебных материалов</h1>

        <p>
          Порядок в материалах — залог успешной учёбы!
        </p>
      </section>

      <section className="about-card">
        <h2>Наша система</h2>

        <p>
          StudyMaterials — это удобная система, где хранятся
          сведения об учебниках, методичках, презентациях и
          лабораторных работах.
        </p>

        <p>
          Мы стремимся создать комфортные условия для
          преподавателей и студентов, а также помочь
          систематизировать учебные материалы.
        </p>
      </section>

      <section className="about-card">
        <h2>Возможности системы</h2>

        <ul>
          <li> Добавление учебников</li>
          <li>Учёт методичек</li>
          <li> Хранение презентаций</li>
          <li> Учёт лабораторных работ</li>
          <li> Просмотр и удаление записей</li>
        </ul>
      </section>

      <section className="about-card">
        <h2>Наши преимущества</h2>

        <ul>
          <li>Удобный интерфейс для работы с материалами</li>
          <li>Быстрый поиск и фильтрация</li>
          <li>Учёт дисциплин и авторов</li>
          <li>Забота о порядке в учебном процессе</li>
        </ul>
      </section>

      <p className="about-footer">
        StudyMaterials — знания начинаются с порядка 
      </p>

        <Link className="demo-link" to="/login">
            Перейти к входу.
        </Link>
    </div>
  )
}

export default About