/* 游戏状态管理 + localStorage 存档 */
(function (global) {
  'use strict';

  var SAVE_KEY = 'stato_save_v1';
  var PLAYER_KEY = 'stato_player_name_v1';

  function defaultSave() {
    return {
      version: 1,
      warned: false,
      playerName: '',
      currentChapter: 1,
      currentSegment: 0,
      completedChapters: [],
      chapterChoices: {},
      finished: false,
      updatedAt: Date.now()
    };
  }

  function loadSave() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.version === 1) return parsed;
    } catch (_e) {}
    return null;
  }

  function saveNow(state) {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('[GameState] 存档失败', e);
    }
  }

  function loadPlayerName() {
    try { return localStorage.getItem(PLAYER_KEY) || ''; } catch (_e) { return ''; }
  }
  function savePlayerName(name) {
    try { localStorage.setItem(PLAYER_KEY, name || ''); } catch (_e) {}
  }

  function resetAll() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_e) {}
  }

  var state = loadSave() || defaultSave();
  state.playerName = state.playerName || loadPlayerName();

  function get() { return state; }

  function setWarned(v) { state.warned = !!v; saveNow(state); }

  function setCurrent(chapter, segment) {
    state.currentChapter = chapter;
    state.currentSegment = segment;
    saveNow(state);
  }

  function recordChoice(chapterId, choiceKey, route) {
    if (!state.chapterChoices[chapterId]) state.chapterChoices[chapterId] = {};
    state.chapterChoices[chapterId][choiceKey] = route;
    saveNow(state);
  }

  function getChoice(chapterId, choiceKey) {
    return state.chapterChoices[chapterId] && state.chapterChoices[chapterId][choiceKey];
  }

  function completeChapter(chapterId) {
    if (state.completedChapters.indexOf(chapterId) === -1) {
      state.completedChapters.push(chapterId);
      state.completedChapters.sort(function (a, b) { return a - b; });
    }
    saveNow(state);
  }

  function isChapterCompleted(chapterId) {
    return state.completedChapters.indexOf(chapterId) !== -1;
  }

  function nextChapter(chapterId) {
    var total = (global.GameData && global.GameData.CHAPTERS.length) || 7;
    if (chapterId < total) {
      state.currentChapter = chapterId + 1;
      state.currentSegment = 0;
    } else {
      state.finished = true;
    }
    saveNow(state);
  }

  function markFinished() { state.finished = true; saveNow(state); }

  function resetProgress() {
    var name = state.playerName;
    state = defaultSave();
    state.playerName = name;
    saveNow(state);
  }

  function setPlayerName(name) {
    name = String(name || '').trim().slice(0, 30);
    state.playerName = name;
    savePlayerName(name);
    saveNow(state);
  }

  global.GameState = {
    get: get,
    setWarned: setWarned,
    setCurrent: setCurrent,
    recordChoice: recordChoice,
    getChoice: getChoice,
    completeChapter: completeChapter,
    isChapterCompleted: isChapterCompleted,
    nextChapter: nextChapter,
    markFinished: markFinished,
    resetProgress: resetProgress,
    resetAll: resetAll,
    setPlayerName: setPlayerName,
    saveNow: function () { saveNow(state); }
  };
}(window));
