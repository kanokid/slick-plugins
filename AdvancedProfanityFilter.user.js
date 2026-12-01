// ==UserScript==
// @name Slick: Advanced Profanity Filter
// @namespace slick-plugin/AdvancedProfanityFilter
// @description Port of the Advanced Profanity Filter extension. Substitute, censor or remove profanity in messages, with per-word match options and an allowlist.
// @match https://app.slack.com/client
// @match https://app.slack.com/client/*
// @run-at document-start
// @inject-into page
// @grant none
// @noframes
// ==/UserScript==
(globalThis.__slickPlugins ??= []).push((require) => {
var module = { exports: {} }, exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// index.ts
var index_exports = {};
__export(index_exports, {
  default: () => AdvancedProfanityFilter
});
module.exports = __toCommonJS(index_exports);
var import_slick = require("$slick");

// constants.ts
var ALL_WORDS_WORDLIST_ID = 0;
var FALSE = 0;
var TRUE = 1;
var FILTER_METHODS = { CENSOR: 0, SUBSTITUTE: 1, REMOVE: 2, OFF: 3 };
var MATCH_METHODS = { EXACT: 0, PARTIAL: 1, WHOLE: 2, REGEX: 3 };

// config.ts
var Config = class {
  censorCharacter = "*";
  censorFixedLength = 0;
  defaultSubstitution = "censored";
  defaultWordMatchMethod = MATCH_METHODS.EXACT;
  defaultWordRepeat = FALSE;
  defaultWordSeparators = FALSE;
  filterMethod = 1;
  // FILTER_METHODS.SUBSTITUTE
  iWordAllowlist = [];
  preserveCase = true;
  preserveFirst = true;
  preserveLast = false;
  substitutionMark = false;
  wordAllowlist = [];
  wordlistId = 0;
  wordlists = [];
  wordlistsEnabled = true;
  words = {};
  wordSubSeparator = ";;";
  constructor(data = {}) {
    Object.assign(this, data);
  }
  static _defaultWords = {
    ass: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: TRUE, separators: FALSE, sub: "butt" },
    asses: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: FALSE, separators: FALSE, sub: "butts" },
    asshole: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "jerk"
    },
    badass: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: TRUE,
      sub: "cool"
    },
    bastard: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "idiot"
    },
    bitch: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "bench"
    },
    cocksucker: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: TRUE,
      sub: "suckup"
    },
    cunt: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "expletive"
    },
    dammit: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: FALSE,
      separators: TRUE,
      sub: "dangit"
    },
    damn: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: FALSE,
      separators: FALSE,
      sub: "dang"
    },
    dumbass: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "idiot"
    },
    fag: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: TRUE, separators: FALSE, sub: "gay" },
    faggot: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "gay"
    },
    fags: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: TRUE, separators: FALSE, sub: "gays" },
    fuck: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: TRUE,
      sub: "freak"
    },
    goddammit: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: TRUE,
      sub: "dangit"
    },
    hell: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: FALSE, separators: FALSE, sub: "heck" },
    jackass: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: TRUE,
      sub: "jerk"
    },
    nigga: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "bruh"
    },
    nigger: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "man"
    },
    niggers: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "people"
    },
    piss: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "pee"
    },
    pissed: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "ticked"
    },
    pussies: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "softies"
    },
    pussy: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "softie"
    },
    shit: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "crap"
    },
    slut: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "tramp"
    },
    tits: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "chest"
    },
    twat: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "dumbo"
    },
    twats: {
      lists: [],
      matchMethod: MATCH_METHODS.EXACT,
      repeat: TRUE,
      separators: FALSE,
      sub: "dumbos"
    },
    whore: {
      lists: [],
      matchMethod: MATCH_METHODS.PARTIAL,
      repeat: TRUE,
      separators: FALSE,
      sub: "tramp"
    },
    wtf: { lists: [], matchMethod: MATCH_METHODS.EXACT, repeat: TRUE, separators: FALSE, sub: "what" }
  };
  defaultWordOptions() {
    return {
      lists: [],
      matchMethod: this.defaultWordMatchMethod,
      repeat: this.defaultWordRepeat,
      separators: this.defaultWordSeparators,
      sub: ""
    };
  }
  addWord(str, options = this.defaultWordOptions()) {
    str = str.trim();
    const merged = { ...this.defaultWordOptions(), ...options };
    if (merged.matchMethod !== MATCH_METHODS.REGEX) {
      str = str.toLowerCase();
    }
    if (Object.keys(this.words).includes(str)) {
      return false;
    } else {
      merged.sub = merged.case === TRUE ? (merged.sub ?? "").trim() : (merged.sub ?? "").trim().toLowerCase();
      this.words[str] = merged;
      return true;
    }
  }
  sanitizeWords() {
    const sanitizedWords = {};
    Object.keys(this.words).toSorted().forEach((key) => {
      sanitizedWords[key.trim().toLowerCase()] = this.words[key];
    });
    this.words = sanitizedWords;
  }
};

// word.ts
var Word = class _Word {
  case;
  escaped;
  lists;
  matchMethod;
  matchRepeated;
  matchSeparators;
  regExp;
  sub;
  subs;
  unicode;
  value;
  _filterMethod;
  static _edgePunctuationRegExp = /(^[,.'"`!@#$%^&*?:;+~_=()[\]{}<>|\\/-]|[,.'"`!@#$%^&*?:;+~_=()[\]{}<>|\\/-]$)/;
  static _escapeRegExp = /[/\\^$*+?.()|[\]{}]/g;
  // oxlint-disable-next-line no-control-regex -- APF checks for double-byte characters, NUL is the range start
  static _unicodeRegExp = /[^\u0000-\u00ff]/;
  static _unicodeWordBoundary = `[\\s.,'"+!?|-]`;
  static emojiRegExp = /(?![*#0-9]+)[\p{Emoji}\p{Emoji_Modifier}\p{Emoji_Component}\p{Emoji_Modifier_Base}\p{Emoji_Presentation}]/gu;
  static nonWordRegExp = /^\s*[^\w]+\s*$/;
  static separatorsPattern = "[-_ ]*";
  static whitespaceRegExp = /^\s+$/;
  static allLowerCase(string) {
    return string.toLowerCase() === string;
  }
  static allUpperCase(string) {
    return string.toUpperCase() === string;
  }
  // Note: Requires the input string to be all lower case
  static capitalizeEachWord(string) {
    const split = string.split(/[-_ ]+/i);
    split.forEach((word) => {
      string = string.replace(word, _Word.capitalizeFirst(word));
    });
    return string;
  }
  static capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  static containsDoubleByte(str) {
    if (!str.length) return false;
    if (str.charCodeAt(0) > 127) return true;
    return _Word._unicodeRegExp.test(str);
  }
  static eachWordCapitalized(string) {
    const split = string.split(/[-_ ]+/i);
    return split.every((word) => _Word.firstCapitalized(word));
  }
  static escapeRegExp(str) {
    return str.replace(_Word._escapeRegExp, "\\$&");
  }
  static firstCapitalized(string) {
    const firstChar = string.charAt(0);
    return firstChar === firstChar.toUpperCase() && firstChar !== firstChar.toLowerCase();
  }
  constructor(word, options, cfg) {
    this.value = word;
    this.case = (options.case ?? FALSE) > FALSE ? TRUE : FALSE;
    this.lists = options.lists === void 0 ? [] : options.lists;
    this.matchMethod = options.matchMethod ?? cfg.defaultWordMatchMethod;
    this.matchRepeated = options.repeat === void 0 ? cfg.defaultWordRepeat : options.repeat;
    this.matchSeparators = options.separators === void 0 ? cfg.defaultWordSeparators : options.separators;
    this.sub = options.sub || cfg.defaultSubstitution;
    this.subs = this.sub.split(cfg.wordSubSeparator);
    this._filterMethod = options._filterMethod ?? cfg.filterMethod;
    this.unicode = _Word.containsDoubleByte(word);
    this.escaped = this.matchMethod === MATCH_METHODS.REGEX ? this.value : _Word.escapeRegExp(this.value);
    this.regExp = this.buildRegExp();
  }
  buildRegExp() {
    try {
      switch (this.matchMethod) {
        case MATCH_METHODS.PARTIAL:
          if (this._filterMethod === 2) {
            if (this.unicode) {
              return new RegExp(
                `(^|${_Word._unicodeWordBoundary}?)([\\w-]*${this.processedPhrase}[\\w-]*)(${_Word._unicodeWordBoundary}?|$)`,
                this.regexOptions
              );
            } else if (this.hasEdgePunctuation) {
              return new RegExp(`(^|\\s)([\\w-]*${this.processedPhrase}[\\w-]*)(\\s|$)`, this.regexOptions);
            } else {
              return new RegExp(`\\s?\\b[\\w-]*${this.processedPhrase}[\\w-]*\\b\\s?`, this.regexOptions);
            }
          } else {
            return new RegExp(this.processedPhrase, this.regexOptions);
          }
        case MATCH_METHODS.WHOLE:
          if (this.unicode) {
            return new RegExp(
              `(^|${_Word._unicodeWordBoundary}*)([\\S]*${this.processedPhrase}[\\S]*)(${_Word._unicodeWordBoundary}*|$)`,
              this.regexOptions
            );
          } else if (this.hasEdgePunctuation) {
            return new RegExp(`(^|\\s)([\\S]*${this.processedPhrase}[\\S]*)(\\s|$)`, this.regexOptions);
          } else {
            return new RegExp(`\\b[\\w-]*${this.processedPhrase}[\\w-]*\\b`, this.regexOptions);
          }
        case MATCH_METHODS.REGEX:
          return new RegExp(this.value, this.regexOptions);
        case MATCH_METHODS.EXACT:
        default:
          if (!this.unicode) {
            if (this.value[0] == "-" || this.value[this.value.length - 1] == "-") {
              this.unicode = true;
            }
          }
          if (this._filterMethod === 2) {
            if (this.unicode) {
              return new RegExp(
                `(^|${_Word._unicodeWordBoundary})(${this.processedPhrase})(${_Word._unicodeWordBoundary}|$)`,
                this.regexOptions
              );
            } else if (this.hasEdgePunctuation) {
              return new RegExp(`(^|\\s)(${this.processedPhrase})(\\s|$)`, this.regexOptions);
            } else {
              return new RegExp(`\\s?\\b${this.processedPhrase}\\b\\s?`, this.regexOptions);
            }
          } else {
            if (this.unicode) {
              return new RegExp(
                `(^|${_Word._unicodeWordBoundary}+)(${this.processedPhrase})(${_Word._unicodeWordBoundary}+|$)`,
                this.regexOptions
              );
            } else if (this.hasEdgePunctuation) {
              return new RegExp(`(^|\\s)(${this.processedPhrase})(\\s|$)`, this.regexOptions);
            } else {
              return new RegExp(`\\b${this.processedPhrase}\\b`, this.regexOptions);
            }
          }
      }
    } catch (err) {
      throw new Error(
        `Failed to create RegExp for '${this.value}'. [${err.name}: ${err.message}]`,
        { cause: err }
      );
    }
  }
  get hasEdgePunctuation() {
    return _Word._edgePunctuationRegExp.test(this.value);
  }
  get processedPhrase() {
    const isEscaped = this.escaped.includes("\\");
    let val = "";
    const lastCharIndex = this.escaped.length - 1;
    for (let i = 0; i < this.escaped.length; i++) {
      if (isEscaped && this.escaped[i] === "\\") {
        val += this.escaped[i];
        i++;
      }
      val += this.escaped[i];
      if (this.matchRepeated) {
        val += "+";
      }
      if (this.matchSeparators) {
        if (i != lastCharIndex) {
          val += _Word.separatorsPattern;
        }
      }
    }
    return val;
  }
  get regexOptions() {
    let options = "gi";
    if (this.unicode) {
      options += "u";
    }
    return options;
  }
};

// wordlist.ts
var Wordlist = class {
  all = [];
  list = [];
  regExps = [];
  skipped = [];
  constructor(cfg, wordlistId) {
    const sorted = Object.keys(cfg.words).toSorted((a, b) => b.length - a.length);
    sorted.forEach((wordStr) => {
      if (wordlistId === ALL_WORDS_WORDLIST_ID || !Array.isArray(cfg.words[wordStr].lists) || cfg.words[wordStr].lists?.includes(wordlistId)) {
        try {
          const word = new Word(wordStr, cfg.words[wordStr], cfg);
          this.list.push(wordStr);
          this.all.push(word);
          this.regExps.push(word.regExp);
        } catch (err) {
          this.skipped.push({ word: wordStr, reason: err });
        }
      }
    });
  }
  find(value) {
    if (typeof value === "string") {
      return this.all[this.list.indexOf(value)];
    }
    return this.all[value];
  }
};

// filter.ts
function randomArrayElement(array) {
  const length = array.length;
  if (length <= 1) return array[0];
  return array[Math.floor(Math.random() * length)];
}
var Filter = class {
  allowlist = [];
  cfg;
  iAllowlist = [];
  wordlistId;
  wordlists = {};
  constructor(cfg) {
    this.cfg = cfg;
    this.wordlistId = cfg.wordlistId == null ? ALL_WORDS_WORDLIST_ID : cfg.wordlistId;
  }
  buildWordlist(wordlistId, rebuild = false) {
    if (wordlistId === false) {
      wordlistId = this.wordlistId;
    }
    if (rebuild || !this.wordlists[wordlistId]) {
      this.wordlists[wordlistId] = new Wordlist(this.cfg, wordlistId);
    }
    return wordlistId;
  }
  checkAllowlist(match, string, matchStartIndex, word) {
    const allowlistLength = this.allowlist.length;
    const iAllowlistLength = this.iAllowlist.length;
    if (allowlistLength || iAllowlistLength) {
      if (allowlistLength && this.allowlist.includes(match)) {
        return true;
      }
      if (iAllowlistLength && this.iAllowlist.includes(match.toLowerCase())) {
        return true;
      }
      if (word.matchMethod === MATCH_METHODS.PARTIAL) {
        const wordOptions = {
          matchMethod: MATCH_METHODS.WHOLE,
          repeat: FALSE,
          separators: FALSE,
          sub: ""
        };
        const wholeWordRegExp = new Word(match, wordOptions, this.cfg).regExp;
        let result;
        while ((result = wholeWordRegExp.exec(string)) !== null) {
          const resultMatch = result.length == 4 ? result[2] : result[0];
          const resultIndex = result.length == 4 ? result.index + result[1].length : result.index;
          if (resultIndex <= matchStartIndex && resultIndex + resultMatch.length >= matchStartIndex + match.length) {
            if (allowlistLength && this.allowlist.includes(resultMatch)) {
              return true;
            }
            if (iAllowlistLength && this.iAllowlist.includes(resultMatch.toLowerCase())) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }
  init(wordlistId = false) {
    this.iAllowlist = this.cfg.iWordAllowlist;
    this.allowlist = this.cfg.wordAllowlist;
    this.wordlistId = this.cfg.wordlistId == null ? ALL_WORDS_WORDLIST_ID : this.cfg.wordlistId;
    this.buildWordlist(wordlistId);
  }
  matchData(wordlist, index, match, args) {
    const word = wordlist.find(index);
    const string = String(args[args.length - 1]);
    const matchStartIndex = Number(args[args.length - 2]);
    const captureGroups = args.slice(0, -2).map((group) => String(group ?? ""));
    const internalCaptureGroups = captureGroups.length > 0 && word?.matchMethod !== MATCH_METHODS.REGEX;
    if (internalCaptureGroups) {
      match = captureGroups[1];
    }
    return {
      word,
      string,
      match,
      matchStartIndex,
      captureGroups,
      internalCaptureGroups
    };
  }
  rebuildWordlists() {
    Object.keys(this.wordlists).forEach((key) => {
      this.buildWordlist(parseInt(key), true);
    });
  }
  replaceText(str, wordlistId = false) {
    wordlistId = this.buildWordlist(wordlistId);
    const wordlist = this.wordlists[wordlistId];
    if (!wordlist?.regExps.length) return str;
    switch (this.cfg.filterMethod) {
      case FILTER_METHODS.OFF:
      case FILTER_METHODS.CENSOR:
        wordlist.regExps.forEach((regExp, index) => {
          str = str.replace(regExp, (originalMatch, ...args) => {
            const { word, string, match, matchStartIndex, captureGroups, internalCaptureGroups } = this.matchData(
              wordlist,
              index,
              originalMatch,
              args
            );
            if (!word) return originalMatch;
            if (this.checkAllowlist(match, string, matchStartIndex, word)) {
              return match;
            }
            let processedMatch = match;
            const unicodeMatch = word.unicode || Word.containsDoubleByte(match);
            if (unicodeMatch) processedMatch = match.replace(Word.emojiRegExp, this.cfg.censorCharacter);
            let censoredString = "";
            const censorLength = this.cfg.censorFixedLength > 0 ? this.cfg.censorFixedLength : processedMatch.length;
            if (this.cfg.preserveFirst && this.cfg.preserveLast) {
              censoredString = processedMatch[0] + this.cfg.censorCharacter.repeat(censorLength - 2) + processedMatch.slice(-1);
            } else if (this.cfg.preserveFirst) {
              censoredString = processedMatch[0] + this.cfg.censorCharacter.repeat(censorLength - 1);
            } else if (this.cfg.preserveLast) {
              censoredString = this.cfg.censorCharacter.repeat(censorLength - 1) + processedMatch.slice(-1);
            } else {
              censoredString = this.cfg.censorCharacter.repeat(censorLength);
            }
            if (internalCaptureGroups) {
              censoredString = captureGroups[0] + censoredString + captureGroups[2];
            }
            return censoredString;
          });
        });
        break;
      case FILTER_METHODS.SUBSTITUTE:
        wordlist.regExps.forEach((regExp, index) => {
          str = str.replace(regExp, (originalMatch, ...args) => {
            const { word, string, match, matchStartIndex, captureGroups, internalCaptureGroups } = this.matchData(
              wordlist,
              index,
              originalMatch,
              args
            );
            if (!word) return originalMatch;
            if (this.checkAllowlist(match, string, matchStartIndex, word)) {
              return match;
            }
            let sub = this.shuffleSubstitution(word.subs);
            if (word.matchMethod == MATCH_METHODS.REGEX && captureGroups.length && word.sub.includes("\\1")) {
              captureGroups.forEach((captureGroup, i) => {
                sub = sub.replace(`\\${i + 1}`, this.cfg.preserveCase ? captureGroup : captureGroup.toLowerCase());
              });
              if (this.cfg.substitutionMark) sub = "[" + sub + "]";
              return sub;
            }
            if (word.case == FALSE && this.cfg.preserveCase) {
              if (Word.allUpperCase(match)) {
                sub = sub.toUpperCase();
              } else if (Word.eachWordCapitalized(match)) {
                sub = Word.capitalizeEachWord(sub);
              } else if (Word.firstCapitalized(match)) {
                sub = Word.capitalizeFirst(sub);
              }
            }
            if (this.cfg.substitutionMark) {
              sub = "[" + sub + "]";
            }
            if (internalCaptureGroups) {
              sub = captureGroups[0] + sub + captureGroups[2];
            }
            return sub;
          });
        });
        break;
      case FILTER_METHODS.REMOVE:
        wordlist.regExps.forEach((regExp, index) => {
          str = str.replace(regExp, (originalMatch, ...args) => {
            const { word, string, match, matchStartIndex, captureGroups, internalCaptureGroups } = this.matchData(
              wordlist,
              index,
              originalMatch,
              args
            );
            if (!word) return originalMatch;
            if (this.checkAllowlist(match.trim(), string, matchStartIndex, word)) {
              return match;
            }
            if (internalCaptureGroups) {
              if (Word.whitespaceRegExp.test(captureGroups[0]) && Word.whitespaceRegExp.test(captureGroups[2])) {
                return captureGroups[0];
              } else if (Word.nonWordRegExp.test(captureGroups[0]) || Word.nonWordRegExp.test(captureGroups[2])) {
                return (captureGroups[0] + captureGroups[2]).trim();
              } else {
                return "";
              }
            } else {
              if (Word.whitespaceRegExp.test(match[0]) && Word.whitespaceRegExp.test(match[match.length - 1])) {
                return match[0];
              } else {
                return "";
              }
            }
          });
        });
        break;
    }
    return str;
  }
  shuffleSubstitution(subs) {
    return randomArrayElement(subs);
  }
};

// apf.ts
var FILTER_METHOD_IDS = {
  censor: FILTER_METHODS.CENSOR,
  substitute: FILTER_METHODS.SUBSTITUTE,
  remove: FILTER_METHODS.REMOVE
};
var MATCH_METHOD_IDS = {
  exact: MATCH_METHODS.EXACT,
  partial: MATCH_METHODS.PARTIAL,
  whole: MATCH_METHODS.WHOLE,
  regex: MATCH_METHODS.REGEX
};
function splitTerms(value) {
  return String(value ?? "").split(/[\n,]/).map((term) => term.trim()).filter(Boolean);
}
function parseTerm(term) {
  const match = term.match(/^(.*?)(?:=>|=)(.*)$/);
  if (!match) return { word: term };
  return { word: match[1].trim(), sub: match[2].trim() };
}
function buildConfig(settings2) {
  const cfg = new Config({
    filterMethod: FILTER_METHOD_IDS[settings2.filterMethod] ?? FILTER_METHODS.SUBSTITUTE,
    censorCharacter: settings2.censorCharacter || "*",
    censorFixedLength: settings2.censorFixedLength,
    defaultSubstitution: settings2.defaultSubstitution || "censored",
    preserveCase: settings2.preserveCase,
    preserveFirst: settings2.preserveFirst,
    preserveLast: settings2.preserveLast,
    substitutionMark: settings2.substitutionMark,
    defaultWordMatchMethod: MATCH_METHOD_IDS[settings2.wordMatchMethod] ?? MATCH_METHODS.EXACT,
    defaultWordRepeat: settings2.wordRepeat ? TRUE : FALSE,
    defaultWordSeparators: settings2.wordSeparators ? TRUE : FALSE,
    iWordAllowlist: splitTerms(settings2.allowlist).map((word) => word.toLowerCase()),
    words: {}
  });
  for (const term of splitTerms(settings2.words)) {
    const { word, sub } = parseTerm(term);
    if (word) cfg.addWord(word, { sub });
  }
  if (settings2.useDefaultWordlist) {
    for (const [word, options] of Object.entries(Config._defaultWords)) {
      cfg.addWord(word, { ...options });
    }
  }
  return cfg;
}
function buildFilter(settings2) {
  const filter = new Filter(buildConfig(settings2));
  filter.init();
  return filter;
}

// message.ts
var TEXT_FIELDS = [
  "text",
  "blocks",
  "blocksProcessed",
  "attachments",
  "extracts",
  "blocks_extracts",
  "blocks_extracts_typed"
];
var TEXT_KEYS = /* @__PURE__ */ new Set(["text", "fallback", "title", "pretext", "footer"]);
function filterString(value, filter) {
  return filter.replaceText(value);
}
function filterDeep(value, filter) {
  if (Array.isArray(value)) {
    let changed = false;
    const next2 = value.map((item) => {
      const out = filterDeep(item, filter);
      if (out !== item) changed = true;
      return out;
    });
    return changed ? next2 : value;
  }
  if (!value || typeof value !== "object") return value;
  let next = null;
  for (const [key, item] of Object.entries(value)) {
    const out = TEXT_KEYS.has(key) && typeof item === "string" ? filterString(item, filter) : filterDeep(item, filter);
    if (out === item) continue;
    next ??= { ...value };
    next[key] = out;
  }
  return next ?? value;
}
function filterMessage(msg, filter) {
  if (!msg) return msg;
  let next = null;
  for (const field of TEXT_FIELDS) {
    if (!Object.hasOwn(msg, field)) continue;
    const value = msg[field];
    const out = typeof value === "string" ? filterString(value, filter) : filterDeep(value, filter);
    if (out === value) continue;
    next ??= { ...msg };
    next[field] = out;
  }
  return next ?? msg;
}

// meta.ts
var id = "AdvancedProfanityFilter";
var pluginName = "Advanced Profanity Filter";
var description = "Port of the Advanced Profanity Filter extension. Substitute, censor or remove profanity in messages, with per-word match options and an allowlist.";
var category = "messages";
var defaultEnabled = false;
var settings = {
  filterMethod: {
    type: "select",
    label: "Filter method",
    description: "How matched words are handled",
    default: "substitute",
    options: [
      { value: "substitute", label: "Substitute" },
      { value: "censor", label: "Censor" },
      { value: "remove", label: "Remove" }
    ]
  },
  useDefaultWordlist: {
    type: "boolean",
    label: "Use built-in wordlist",
    description: "Advanced Profanity Filter's default wordlist, with its substitutions and match options",
    default: true
  },
  words: {
    type: "text",
    label: "Custom words",
    description: "One per line or comma-separated. Optional substitution after = (several with ;;). Overrides the same built-in word.",
    default: ""
  },
  allowlist: {
    type: "text",
    label: "Allowlist",
    description: "Words to never filter, one per line or comma-separated (case-insensitive)",
    default: ""
  },
  wordMatchMethod: {
    type: "select",
    label: "Match method for custom words",
    description: "Exact matches whole words, partial matches inside larger words, whole matches the word plus affixes, regex uses your term as a pattern",
    default: "exact",
    options: [
      { value: "exact", label: "Exact" },
      { value: "partial", label: "Partial" },
      { value: "whole", label: "Whole" },
      { value: "regex", label: "RegExp" }
    ]
  },
  wordRepeat: {
    type: "boolean",
    label: "Match repeated characters",
    description: 'For custom words: also match "daaamn"-style repeats',
    default: false
  },
  wordSeparators: {
    type: "boolean",
    label: "Match separators",
    description: "For custom words: also match words split by spaces, dashes and underscores",
    default: false
  },
  defaultSubstitution: {
    type: "text",
    label: "Default substitution",
    description: "Used for custom words without one of their own",
    default: "censored"
  },
  preserveCase: {
    type: "boolean",
    label: "Preserve case",
    description: "Substitutions copy the case of the original word",
    default: true
  },
  substitutionMark: {
    type: "boolean",
    label: "Mark substitutions",
    description: "Wrap substituted words in [brackets]",
    default: false
  },
  censorCharacter: {
    type: "text",
    label: "Censor character",
    default: "*"
  },
  censorFixedLength: {
    type: "number",
    label: "Fixed censor length",
    description: "Censored words become this many characters; 0 keeps the original length",
    default: 0,
    min: 0
  },
  preserveFirst: {
    type: "boolean",
    label: "Keep first letter",
    default: true
  },
  preserveLast: {
    type: "boolean",
    label: "Keep last letter",
    default: false
  }
};

// index.ts
var LIVE = [
  "filterMethod",
  "useDefaultWordlist",
  "words",
  "allowlist",
  "wordMatchMethod",
  "wordRepeat",
  "wordSeparators",
  "defaultSubstitution",
  "preserveCase",
  "substitutionMark",
  "censorCharacter",
  "censorFixedLength",
  "preserveFirst",
  "preserveLast"
];
var AdvancedProfanityFilter = class extends import_slick.SlickPlugin {
  static requiredAPIs = ["react", "redux"];
  static id = id;
  static pluginName = pluginName;
  static description = description;
  static category = category;
  static defaultEnabled = defaultEnabled;
  static settings = settings;
  static liveSettings = LIVE;
  filter;
  start() {
    this.compile();
    this.api.redux.patchSlice("messages", (_channelId, bucket) => {
      if (!bucket || typeof bucket !== "object") return bucket;
      return this.api.redux.mapEntries(bucket, (_ts, message) => this.apply(message));
    });
    this.patchMessageRows();
    this.patchSearch();
    this.patchActivityFeed();
    this.api.redux.patchThunk(
      "showNotification",
      (original) => (args, ...rest) => original(args?.message ? { ...args, message: this.apply(args.message) } : args, ...rest)
    );
    const wordlist = Object.keys(this.filter?.wordlists[0]?.list ?? {});
    this.log(
      wordlist.length ? `filtering with ${wordlist.length} words (${this.config.filterMethod})` : "no words configured"
    );
  }
  onSettingsChange() {
    this.compile();
    this.api.redux.refresh();
  }
  compile() {
    this.filter = buildFilter(this.config);
    for (const skipped of this.filter.wordlists[0]?.skipped ?? []) {
      this.log(`skipped '${skipped.word}':`, skipped.reason);
    }
  }
  apply(message) {
    return this.filter ? filterMessage(message, this.filter) : message;
  }
  /** These rows receive copied message props, so the store patch alone can't
   *  update an already mounted conversation. */
  patchMessageRows() {
    for (const name of ["MessageWrapper", "ThreadRootGeneric"]) {
      this.api.patchComponent(name, (Original) => (props) => {
        const React = this.api.react;
        const version = this.api.redux.usePatchVersion();
        const msg = React.useMemo(() => this.apply(props.msg), [props.msg, version]);
        return React.createElement(Original, { ...props, msg });
      });
    }
  }
  /** `ActivityItem` gets its own message payload, not one from the store. */
  patchActivityFeed() {
    this.api.patchComponent("ActivityItem", (Original) => (props) => {
      const React = this.api.react;
      const version = this.api.redux.usePatchVersion();
      const msg = React.useMemo(() => this.apply(props.msg), [props.msg, version]);
      return React.createElement(Original, { ...props, msg });
    });
  }
  // Search keeps its own copies that never pass through `messages`.
  patchSearch() {
    this.api.patchComponent(
      "MessageListItem",
      (Original) => (props) => this.renderSearch(Original, props)
    );
  }
  renderSearch(Original, props) {
    const React = this.api.react;
    const version = this.api.redux.usePatchVersion();
    const result = React.useMemo(() => {
      const found = props.result?.messages;
      if (!found?.length) return props.result;
      const next = found.map((msg) => this.apply(msg) ?? msg);
      return next.some((msg, i) => msg !== found[i]) ? { ...props.result, messages: next } : props.result;
    }, [props.result, version]);
    return React.createElement(Original, { ...props, result });
  }
};
return module.exports.default;
});

//# sourceURL=slick:///plugins/AdvancedProfanityFilter.user.js
