import {
  ZAvatarFontAwesomeBuilder,
  ZAvatarImageBuilder,
  ZRouteBuilder,
} from "@zthun/fashion-boutique";

/**
 * The route descriptor for the home page.
 */
export const ZFashionRouteHome = new ZRouteBuilder()
  .name("Fashion")
  .path("")
  .description("Build Something Pretty")
  .avatar(new ZAvatarImageBuilder().src("/images/svg/fashion.svg").build())
  .build();

/**
 * The route descriptor for the theme gallery.
 */
export const ZFashionRouteTheme = new ZRouteBuilder()
  .name("Theme")
  .path("theme")
  .description("Define Colors")
  .avatar(new ZAvatarFontAwesomeBuilder().name("palette").build())
  .build();

/**
 * The route descriptor for the Boutique component section.
 */
export const ZFashionRouteBoutique = new ZRouteBuilder()
  .name("Boutique")
  .path("boutique")
  .description("Components for React")
  .avatar(new ZAvatarFontAwesomeBuilder().name("store").build())
  .build();

/**
 * The route descriptor for the alert demo.
 */
export const ZFashionRouteAlert = new ZRouteBuilder()
  .name("Alert")
  .path("alert")
  .description("Colorful User Feedback")
  .avatar(new ZAvatarFontAwesomeBuilder().name("warning").build())
  .build();

/**
 * The route descriptor for the boolean control demo.
 */
export const ZFashionRouteBoolean = new ZRouteBuilder()
  .name("Boolean")
  .path("boolean")
  .description("Basic Togglers")
  .avatar(new ZAvatarFontAwesomeBuilder().name("toggle-off").build())
  .build();

/**
 * The route descriptor for the bubble demo.
 */
export const ZFashionRouteBubble = new ZRouteBuilder()
  .name("Bubble")
  .path("bubble")
  .description("Content in a Circle")
  .avatar(new ZAvatarFontAwesomeBuilder().name("circle").build())
  .build();

/**
 * The route descriptor for the button demo.
 */
export const ZFashionRouteButton = new ZRouteBuilder()
  .name("Button")
  .path("button")
  .description("Click To Activate")
  .avatar(new ZAvatarFontAwesomeBuilder().name("circle-dot").build())
  .build();

/**
 * The route descriptor for the carousel demo.
 */
export const ZFashionRouteCarousel = new ZRouteBuilder()
  .name("Carousel")
  .path("carousel")
  .description("Merry-Go-Round Content")
  .avatar(new ZAvatarFontAwesomeBuilder().name("horse").build())
  .build();

/**
 * The route descriptor for the chart demo.
 */
export const ZFashionRouteChart = new ZRouteBuilder()
  .name("Chart")
  .path("chart")
  .description("Visualizations")
  .avatar(new ZAvatarFontAwesomeBuilder().name("chart-pie").build())
  .build();

/**
 * The route descriptor for the choice demo.
 */
export const ZFashionRouteChoice = new ZRouteBuilder()
  .name("Choice")
  .path("choice")
  .description("Choose From an Option List")
  .avatar(new ZAvatarFontAwesomeBuilder().name("hand-pointer").build())
  .build();

/**
 * The route descriptor for the drawer demo.
 */
export const ZFashionRouteDrawer = new ZRouteBuilder()
  .name("Drawer")
  .path("drawer")
  .description("Pop Out Navigation")
  .avatar(new ZAvatarFontAwesomeBuilder().name("inbox").build())
  .build();

/**
 * The route descriptor for the form demo.
 */
export const ZFashionRouteForm = new ZRouteBuilder()
  .name("Form")
  .path("form")
  .description("Generate and Submit Forms")
  .avatar(new ZAvatarFontAwesomeBuilder().name("computer-mouse").build())
  .build();

/**
 * The route descriptor for the grid view demo.
 */
export const ZFashionRouteGridView = new ZRouteBuilder()
  .name("Grid View")
  .path("grid-view")
  .description("Paginated Grid With Built In Navigation")
  .avatar(new ZAvatarFontAwesomeBuilder().name("grip").build())
  .build();

/**
 * The route descriptor for the repository on GitHub.
 */
export const ZFashionRouteGithub = new ZRouteBuilder()
  .github("zthun", "fashion")
  .build();

/**
 * The route descriptor for the image demo.
 */
export const ZFashionRouteImage = new ZRouteBuilder()
  .name("Image")
  .path("image")
  .description("Show raster or vector graphics")
  .avatar(new ZAvatarFontAwesomeBuilder().name("image").build())
  .build();

/**
 * The route descriptor for the list demo.
 */
export const ZFashionRouteList = new ZRouteBuilder()
  .name("List")
  .path("list")
  .description("Line Items")
  .avatar(new ZAvatarFontAwesomeBuilder().name("list").build())
  .build();

/**
 * The route descriptor for the modal demo.
 */
export const ZFashionRouteModal = new ZRouteBuilder()
  .name("Modal")
  .path("modal")
  .description("Window Container")
  .avatar(new ZAvatarFontAwesomeBuilder().name("window-maximize").build())
  .build();

/**
 * The route descriptor for the number input demo.
 */
export const ZFashionRouteNumber = new ZRouteBuilder()
  .name("Number")
  .path("number")
  .description("Numeric Spinners")
  .avatar(new ZAvatarFontAwesomeBuilder().name("5").build())
  .build();

/**
 * The route descriptor for the pagination demo.
 */
export const ZFashionRoutePagination = new ZRouteBuilder()
  .name("Pagination")
  .path("pagination")
  .description("Paged data")
  .avatar(new ZAvatarFontAwesomeBuilder().name("book").build())
  .build();

/**
 * The route descriptor for the popup demo.
 */
export const ZFashionRoutePopup = new ZRouteBuilder()
  .name("Popup")
  .path("popup")
  .description("Pop content")
  .avatar(new ZAvatarFontAwesomeBuilder().name("comment").build())
  .build();

/**
 * The route descriptor for the loading indicator demo.
 */
export const ZFashionRouteSuspense = new ZRouteBuilder()
  .name("Suspense")
  .path("suspense")
  .description("Loading and Waiting")
  .avatar(new ZAvatarFontAwesomeBuilder().name("spinner").build())
  .build();

/**
 * The route descriptor for the text input demo.
 */
export const ZFashionRouteText = new ZRouteBuilder()
  .name("Text")
  .path("text")
  .description("Characters, Sentences, and Paragraphs")
  .avatar(new ZAvatarFontAwesomeBuilder().name("font").build())
  .build();

/**
 * The route descriptor for the typography demo.
 */
export const ZFashionRouteTypography = new ZRouteBuilder()
  .name("Typography")
  .path("typography")
  .description("Standard Page Structures")
  .avatar(new ZAvatarFontAwesomeBuilder().name("mountain-sun").build())
  .build();

/**
 * The route descriptor for the wizard demo.
 */
export const ZFashionRouteWizard = new ZRouteBuilder()
  .name("Wizard")
  .path("wizard")
  .description("Step by Step Navigation")
  .avatar(new ZAvatarFontAwesomeBuilder().name("hat-wizard").build())
  .build();

/**
 * The route descriptor for the YouTube demo.
 */
export const ZFashionRouteYouTube = new ZRouteBuilder()
  .name("YouTube")
  .path("you-tube")
  .description("Embed YouTube videos")
  .avatar(
    new ZAvatarFontAwesomeBuilder().name("youtube").family("brands").build(),
  )
  .build();

/**
 * The component demo routes displayed in the sidebar.
 */
export const ZFashionRouteAllComponents = [
  ZFashionRouteAlert,
  ZFashionRouteBoolean,
  ZFashionRouteBubble,
  ZFashionRouteButton,
  ZFashionRouteCarousel,
  ZFashionRouteChart,
  ZFashionRouteChoice,
  ZFashionRouteDrawer,
  ZFashionRouteForm,
  ZFashionRouteGridView,
  ZFashionRouteImage,
  ZFashionRouteList,
  ZFashionRouteModal,
  ZFashionRouteNumber,
  ZFashionRoutePagination,
  ZFashionRoutePopup,
  ZFashionRouteSuspense,
  ZFashionRouteText,
  ZFashionRouteTypography,
  ZFashionRouteWizard,
  ZFashionRouteYouTube,
];
