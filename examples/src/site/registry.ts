export type CategoryId = 'forms' | 'layout' | 'data' | 'feedback' | 'navigation';

export interface ComponentMeta {
    slug: string;
    name: string;
    path: string;
    category: CategoryId;
    description: {
        pt: string;
        en: string;
        es: string;
    };
    doc: string;
}

const docBase = 'https://github.com/mabesi/react-components/blob/main/docs';

export const categories: { id: CategoryId; label: { pt: string; en: string; es: string } }[] = [
    { id: 'forms', label: { pt: 'Ações e formulários', en: 'Actions and forms', es: 'Acciones y formularios' } },
    { id: 'layout', label: { pt: 'Layout e conteúdo', en: 'Layout and content', es: 'Diseño y contenido' } },
    { id: 'data', label: { pt: 'Exibição de dados', en: 'Data display', es: 'Visualización de datos' } },
    { id: 'feedback', label: { pt: 'Feedback e overlays', en: 'Feedback and overlays', es: 'Feedback y overlays' } },
    { id: 'navigation', label: { pt: 'Navegação', en: 'Navigation', es: 'Navegación' } },
];

export const components: ComponentMeta[] = [
    {
        slug: 'button',
        name: 'Button',
        path: '/button',
        category: 'forms',
        description: {
            pt: 'Botões padronizados e temáticos, com variantes, tamanhos e estado de carregamento.',
            en: 'Standardized, theme-aware buttons with variants, sizes and a loading state.',
            es: 'Botones estandarizados y temáticos, con variantes, tamaños y estado de carga.',
        },
        doc: `${docBase}/BUTTON.md`,
    },
    {
        slug: 'checkbox',
        name: 'Checkbox',
        path: '/checkbox',
        category: 'forms',
        description: {
            pt: 'Seleção booleana com estado indeterminado, erro e suporte a teclado.',
            en: 'Boolean selection with indeterminate and error states, and keyboard support.',
            es: 'Selección booleana con estado indeterminado, error y soporte de teclado.',
        },
        doc: `${docBase}/CHECKBOX.md`,
    },
    {
        slug: 'dynamicform',
        name: 'DynamicForm',
        path: '/dynamicform',
        category: 'forms',
        description: {
            pt: 'Formulários complexos a partir de uma configuração JSON, com validação e i18n.',
            en: 'Complex forms from a JSON configuration, with validation and i18n.',
            es: 'Formularios complejos desde una configuración JSON, con validación e i18n.',
        },
        doc: `${docBase}/DYNAMICFORM.md`,
    },
    {
        slug: 'input',
        name: 'Input',
        path: '/input',
        category: 'forms',
        description: {
            pt: 'Campos de texto com rótulos, ajuda, validação e adornos.',
            en: 'Text fields with labels, helper text, validation and adornments.',
            es: 'Campos de texto con etiquetas, ayuda, validación y adornos.',
        },
        doc: `${docBase}/INPUT.md`,
    },
    {
        slug: 'select',
        name: 'Select',
        path: '/select',
        category: 'forms',
        description: {
            pt: 'Menus de seleção simples ou múltipla, com busca e opções customizadas.',
            en: 'Single or multiple dropdowns with search and custom option rendering.',
            es: 'Menús de selección simple o múltiple, con búsqueda y opciones personalizadas.',
        },
        doc: `${docBase}/SELECT.md`,
    },
    {
        slug: 'switch',
        name: 'Switch',
        path: '/switch',
        category: 'forms',
        description: {
            pt: 'Alternância entre dois estados, com ícones, rótulos e tamanhos.',
            en: 'Binary toggle with icons, labels and multiple sizes.',
            es: 'Alternancia entre dos estados, con iconos, etiquetas y tamaños.',
        },
        doc: `${docBase}/SWITCH.md`,
    },
    {
        slug: 'accordion',
        name: 'Accordion',
        path: '/accordion',
        category: 'layout',
        description: {
            pt: 'Seções expansíveis para organizar conteúdo denso sem perder contexto.',
            en: 'Expandable sections for organizing dense content without losing context.',
            es: 'Secciones expandibles para organizar contenido denso sin perder contexto.',
        },
        doc: `${docBase}/ACCORDION.md`,
    },
    {
        slug: 'card',
        name: 'Card',
        path: '/card',
        category: 'layout',
        description: {
            pt: 'Contêiner flexível com cabeçalho, corpo, rodapé, imagem e variantes.',
            en: 'Flexible container with header, body, footer, image and variants.',
            es: 'Contenedor flexible con cabecera, cuerpo, pie, imagen y variantes.',
        },
        doc: `${docBase}/CARD.md`,
    },
    {
        slug: 'section',
        name: 'Section',
        path: '/section',
        category: 'layout',
        description: {
            pt: 'Agrupamento de conteúdo com título e comportamento recolhível.',
            en: 'Content grouping with a title and optional collapsible behavior.',
            es: 'Agrupación de contenido con título y comportamiento plegable.',
        },
        doc: `${docBase}/SECTION.md`,
    },
    {
        slug: 'tabs',
        name: 'Tabs',
        path: '/tabs',
        category: 'layout',
        description: {
            pt: 'Conteúdo dividido em seções alternáveis, acessíveis por teclado.',
            en: 'Content split into switchable sections, accessible by keyboard.',
            es: 'Contenido dividido en secciones alternables, accesibles por teclado.',
        },
        doc: `${docBase}/TABS.md`,
    },
    {
        slug: 'avatar',
        name: 'Avatar',
        path: '/avatar',
        category: 'data',
        description: {
            pt: 'Representação de usuário com imagem, iniciais, ícone e status.',
            en: 'User representation with image, initials, icon fallback and status.',
            es: 'Representación de usuario con imagen, iniciales, icono y estado.',
        },
        doc: `${docBase}/AVATAR.md`,
    },
    {
        slug: 'badge',
        name: 'Badge',
        path: '/badge',
        category: 'data',
        description: {
            pt: 'Indicadores de status, contadores e rótulos com variantes semânticas.',
            en: 'Status indicators, counters and labels with semantic variants.',
            es: 'Indicadores de estado, contadores y etiquetas con variantes semánticas.',
        },
        doc: `${docBase}/BADGE.md`,
    },
    {
        slug: 'datatable',
        name: 'DataTable',
        path: '/datatable',
        category: 'data',
        description: {
            pt: 'Tabela com ordenação, paginação, seleção de linhas e visão em cards no mobile.',
            en: 'Table with sorting, pagination, row selection and a mobile card view.',
            es: 'Tabla con ordenación, paginación, selección de filas y vista de tarjetas en móvil.',
        },
        doc: `${docBase}/DATATABLE.md`,
    },
    {
        slug: 'progress',
        name: 'ProgressBar',
        path: '/progress',
        category: 'data',
        description: {
            pt: 'Progresso determinado ou indeterminado, com rótulos e variantes.',
            en: 'Determinate or indeterminate progress, with labels and variants.',
            es: 'Progreso determinado o indeterminado, con etiquetas y variantes.',
        },
        doc: `${docBase}/PROGRESSBAR.md`,
    },
    {
        slug: 'skeleton',
        name: 'Skeleton',
        path: '/skeleton',
        category: 'data',
        description: {
            pt: 'Placeholders de carregamento em texto, círculo e retângulo.',
            en: 'Loading placeholders in text, circular and rectangular shapes.',
            es: 'Marcadores de carga en texto, círculo y rectángulo.',
        },
        doc: `${docBase}/SKELETON.md`,
    },
    {
        slug: 'spinner',
        name: 'Spinner',
        path: '/spinner',
        category: 'data',
        description: {
            pt: 'Indicador de carregamento leve, com tamanhos e cores.',
            en: 'Lightweight loading indicator with sizes and colors.',
            es: 'Indicador de carga ligero, con tamaños y colores.',
        },
        doc: `${docBase}/SPINNER.md`,
    },
    {
        slug: 'tooltip',
        name: 'Tooltip',
        path: '/tooltip',
        category: 'data',
        description: {
            pt: 'Informação contextual no hover ou foco, em quatro posições.',
            en: 'Contextual information on hover or focus, in four positions.',
            es: 'Información contextual al pasar o enfocar, en cuatro posiciones.',
        },
        doc: `${docBase}/TOOLTIP.md`,
    },
    {
        slug: 'alert',
        name: 'Alert',
        path: '/alert',
        category: 'feedback',
        description: {
            pt: 'Mensagens de feedback com variantes semânticas e título opcional.',
            en: 'Feedback messages with semantic variants and an optional title.',
            es: 'Mensajes de feedback con variantes semánticas y título opcional.',
        },
        doc: `${docBase}/ALERT.md`,
    },
    {
        slug: 'drawer',
        name: 'Drawer',
        path: '/drawer',
        category: 'feedback',
        description: {
            pt: 'Painel lateral com quatro posições, backdrop e gestão de foco.',
            en: 'Side panel with four placements, backdrop and focus management.',
            es: 'Panel lateral con cuatro posiciones, fondo y gestión de foco.',
        },
        doc: `${docBase}/DRAWER.md`,
    },
    {
        slug: 'modal',
        name: 'Modal',
        path: '/modal',
        category: 'feedback',
        description: {
            pt: 'Diálogo acessível com tamanhos, portal e fechamento por Escape.',
            en: 'Accessible dialog with sizes, portal rendering and Escape to close.',
            es: 'Diálogo accesible con tamaños, portal y cierre con Escape.',
        },
        doc: `${docBase}/MODAL.md`,
    },
    {
        slug: 'toast',
        name: 'Toast',
        path: '/toast',
        category: 'feedback',
        description: {
            pt: 'Notificação breve, com dispensa automática e posicionamento.',
            en: 'Brief notification with auto-dismiss and positioning options.',
            es: 'Notificación breve, con descarte automático y posicionamiento.',
        },
        doc: `${docBase}/TOAST.md`,
    },
    {
        slug: 'breadcrumb',
        name: 'Breadcrumb',
        path: '/breadcrumb',
        category: 'navigation',
        description: {
            pt: 'Hierarquia de navegação com separadores e estado ativo.',
            en: 'Navigation hierarchy with separators and an active state.',
            es: 'Jerarquía de navegación con separadores y estado activo.',
        },
        doc: `${docBase}/BREADCRUMB.md`,
    },
];

export const byCategory = (id: CategoryId) => components.filter(component => component.category === id);

export const findComponent = (slug: string) => components.find(component => component.slug === slug);

export const prevComponent = (slug: string) => {
    const index = components.findIndex(component => component.slug === slug);
    return index > 0 ? components[index - 1] : components[components.length - 1];
};

export const nextComponent = (slug: string) => {
    const index = components.findIndex(component => component.slug === slug);
    return index >= 0 && index < components.length - 1 ? components[index + 1] : components[0];
};
