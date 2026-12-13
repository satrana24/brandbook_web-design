// Порядок идентификаторов задаёт приоритет разделов в каталоге и поиске.
export const roles = {
  designer: {
    title: 'Дизайнерам', label: 'Дизайнер',
    description: 'Логотип, шрифты и графика для визуальных материалов.',
    sections: ['logo','colors','typography','graphics','constructor','materials','cobranding','about'],
    picks: ['wordmark','grid','cross']
  },
  organizer: {
    title: 'Организаторам мероприятий', label: 'Организатор мероприятий',
    description: 'Правила оформления афиш, анонсов и событий.',
    sections: ['events','constructor','materials','voice','cobranding','logo','colors','typography','about'],
    picks: ['poster','invite','pair']
  },
  resident: {
    title: 'Резидентам', label: 'Резидент',
    description: 'Как сочетать свой бренд с айдентикой пространства.',
    sections: ['cobranding','logo','materials','constructor','colors','typography','about'],
    picks: ['pair','resident','inverse']
  },
  marketing: {
    title: 'Маркетингу и PR', label: 'Специалист по маркетингу и PR',
    description: 'Тон общения, публикации и рекламные материалы.',
    sections: ['voice','events','materials','constructor','cobranding','graphics','colors','typography','logo','about'],
    picks: ['social','invite','colors']
  },
  all: {
    title: 'Весь брендбук', label: 'Весь брендбук',
    description: 'Все разделы, инструменты и материалы без фильтра по профессии.',
    sections: ['about','logo','colors','typography','graphics','voice','events','cobranding','constructor','materials'],
    picks: ['wordmark','colors','poster']
  }
}
