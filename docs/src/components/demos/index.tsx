"use client";

import type { PlaygroundEntry } from "./types";
import { demo as avatar } from "./primitives/avatar";
import { demo as badge } from "./primitives/badge";
import { demo as button } from "./primitives/button";
import { demo as calendar } from "./primitives/calendar";
import { demo as checkbox } from "./primitives/checkbox";
import { demo as colourswatch } from "./primitives/colourswatch";
import { demo as colourfultext } from "./primitives/colourfultext";
import { demo as container } from "./primitives/container";
import { demo as copybutton } from "./primitives/copybutton";
import { demo as scrollbutton } from "./primitives/scrollbutton";
import { demo as divider } from "./primitives/divider";
import { demo as drawer } from "./primitives/drawer";
import { demo as heading } from "./primitives/heading";
import { demo as input } from "./primitives/input";
import { demo as modal } from "./primitives/modal";
import { demo as pillselector } from "./primitives/pillselector";
import { demo as pageindicator } from "./primitives/pageindicator";
import { demo as popover } from "./primitives/popover";
import { demo as progress } from "./primitives/progress";
import { demo as radio } from "./primitives/radio";
import { demo as skeleton } from "./primitives/skeleton";
import { demo as spinner } from "./primitives/spinner";
import { demo as stack } from "./primitives/stack";
import { demo as text } from "./primitives/text";
import { demo as textarea } from "./primitives/textarea";
import { demo as toggleswitch } from "./primitives/toggleswitch";
import { demo as tooltip } from "./primitives/tooltip";
import { demo as timepicker } from "./primitives/timepicker";
import { demo as wheelpicker } from "./primitives/wheelpicker";
import { demo as floatingcard } from "./primitives/floatingcard";
import { demo as accordion } from "./components/accordion";
import { demo as alert } from "./components/alert";
import { demo as bentogrid } from "./components/bentogrid";
import { demo as card } from "./components/card";
import { demo as carousel } from "./components/carousel";
import { demo as colourpicker } from "./components/colourpicker";
import { demo as confirmdialog } from "./components/confirmdialog";
import { demo as dateinput } from "./components/dateinput";
import { demo as hourinput } from "./components/hourinput";
import { demo as dropdownmenu } from "./components/dropdownmenu";
import { demo as contextmenu } from "./components/contextmenu";
import { demo as emptystate } from "./components/emptystate";
import { demo as field } from "./components/field";
import { demo as floatingactionbar } from "./components/floatingactionbar";
import { demo as inputdialog } from "./components/inputdialog";
import { demo as profilecard } from "./components/profilecard";
import { demo as multiselect } from "./components/multiselect";
import { demo as searchinput } from "./components/searchinput";
import { demo as select } from "./components/select";
import { demo as selectablecard } from "./components/selectablecard";
import { demo as table } from "./components/table";
import { demo as tabs } from "./components/tabs";
import { demo as timeline } from "./components/timeline";
import { demo as statgroup } from "./components/statgroup";
import { demo as segmentedbar } from "./components/segmentedbar";
import { demo as barlist } from "./components/barlist";
import { demo as barchart } from "./components/barchart";
import { demo as heatmapmatrix } from "./components/heatmapmatrix";
import { demo as navbar } from "./components/navbar";

export const DEMOS_REGISTRY: Record<string, PlaygroundEntry> = {
  avatar,
  badge,
  button,
  calendar,
  checkbox,
  colourswatch,
  colourfultext,
  container,
  copybutton,
  scrollbutton,
  divider,
  drawer,
  heading,
  input,
  modal,
  pillselector,
  pageindicator,
  popover,
  progress,
  radio,
  skeleton,
  spinner,
  stack,
  text,
  textarea,
  toggleswitch,
  tooltip,
  timepicker,
  wheelpicker,
  floatingcard,
  accordion,
  alert,
  bentogrid,
  card,
  carousel,
  colourpicker,
  confirmdialog,
  dateinput,
  hourinput,
  dropdownmenu,
  contextmenu,
  emptystate,
  field,
  floatingactionbar,
  inputdialog,
  profilecard,
  multiselect,
  searchinput,
  select,
  selectablecard,
  table,
  tabs,
  timeline,
  statgroup,
  segmentedbar,
  barlist,
  barchart,
  heatmapmatrix,
  navbar,
};

export function getPlaygroundEntry(name: string): PlaygroundEntry | undefined {
  return DEMOS_REGISTRY[name];
}
