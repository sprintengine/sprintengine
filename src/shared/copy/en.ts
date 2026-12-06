// Every word the app shows, in one place, so it can be read and cut in one
// sitting and translated later (owner ruling 2026-11-15). A surface imports
// `copy` from `./index` instead of writing its own sentence. Text that varies
// is a function of what it needs, so a translation can reorder or inflect it.
//
// How the words are written:
//
// - A tooltip names the thing or says its state, in a few words: "Up to date",
//   not "SprintEngine Studio is up to date. Click to check again."
// - No "Click to", "Press to", "This will". The control is already a button.
// - No product name where the person is already inside the product.
// - A sentence only when a fragment would mislead. A paragraph never: a
//   tooltip that needs one is the wrong component.
// - `npm run report:copy` lists every entry by length, and every string still
//   written inline in a component, longest first.
//
// How the file is laid out: a section per source file, nested by its folders,
// with the file's path above it, so `copy.settings.settledChatsSettingsTab`
// holds what SettledChatsSettingsTab.tsx shows. The desktop's sections are
// named from src/renderer/src/components (or src/renderer/src for the rest);
// the phone's sit under `phone`, named from mobile/src/features. A key is the
// first words of its text, so a rewrite may leave the key behind; that is
// fine, the text is what counts. A file that already has a `copy` of its own
// imports the catalog as `appCopy`.
//
// Text that is only formatting (`${name} · ${count}`) stays in its file. So do
// prompts sent to an agent, log lines and anything code compares.

export const en = {
  appUpdate: {
    check: 'Check for updates',
    checking: 'Checking for updates…',
    checkFailed: 'Update check failed — retry',
    upToDate: 'Up to date',
    available: (version: string | null) => (version ? `Download update ${version}` : 'Download update'),
    downloadFailed: (version: string | null) =>
      version ? `${version} failed to download — retry` : 'Download failed — retry',
    downloading: (percent: number) => `Downloading update… ${percent}%`,
    ready: (version: string | null) => (version ? `Restart to update to ${version}` : 'Restart to update'),
    installing: 'Installing update…',
    confirmTitle: (version: string | null) => (version ? `Update to ${version}?` : 'Install the update?'),
    confirmBody: (requiresAdmin: boolean) =>
      requiresAdmin
        ? 'BuildDog restarts on the new version, interrupting working agents. Windows will ask for administrator permission.'
        : 'BuildDog restarts on the new version, interrupting working agents.',
    confirmLabel: 'Restart to update',
    checkFailedToast: 'Couldn’t check for updates',
    updateFailedToast: 'Update failed',
  },
  auxWindows: {
    // src/renderer/src/components/auxWindows/AuxWindowApp.tsx
    auxWindowApp: {
      loading: 'Loading…',
      unknownAuxiliaryWindow: 'Unknown auxiliary window.',
      missingPaneForThisWindow: 'Missing pane for this window.',
      missingRepositoryForDiffViewer: 'Missing repository for diff viewer.',
    },
    // src/renderer/src/components/auxWindows/BranchStepPicker.tsx
    branchStepPicker: {
      branchSteps: 'Branch steps',
    },
    // src/renderer/src/components/auxWindows/branchSteps.ts
    branchSteps: {
      uncommitted: 'Uncommitted',
      allChanges: 'All changes',
      allCommits: (length: unknown) => `All commits ${length}`,
    },
    // src/renderer/src/components/auxWindows/CheckpointDiffWindow.tsx
    checkpointDiffWindow: {
      onlyPartOfThisEdit: 'Only part of this edit was saved.',
      theToolEditCouldNot: "Could not display this edit's diff.",
      invalidCheckpointDiffRequest: 'Invalid checkpoint diff request.',
      checkpointDiff: 'Checkpoint diff',
      loadingCheckpointDiff: 'Loading checkpoint diff',
      retry: 'Retry',
    },
    // src/renderer/src/components/auxWindows/DiffChatToolbar.tsx
    diffChatToolbar: {
      selectedLines: 'Selected lines',
      askTheAgentAboutThese: 'Ask the agent about these lines',
      askTheAgentAboutThis: 'Ask the agent about this…',
      addToChat: 'Add to chat',
    },
    // src/renderer/src/components/auxWindows/DiffFileTree.tsx
    diffFileTree: {
      noChangedFiles: 'No changed files',
      stagedAndUnstagedChanges: (name: unknown) => `${name}: staged and unstaged changes`,
      collapseAll: 'Collapse all',
      collapseAllFolders: 'Collapse all folders',
      changedFilesInThisDiff: 'Changed files in this diff',
      changedFiles: 'Changed files',
      resizeChangedFiles: 'Resize changed files',
    },
    // src/renderer/src/components/auxWindows/DiffViewer.tsx
    diffViewer: {
      thisFileCannotBeRead: 'This file cannot be read from here.',
      showInTheApp: 'Show in the app',
      diffSettings: 'Diff settings',
      wordWrap: 'Word wrap',
      ignoreWhitespace: 'Ignore whitespace',
      notAGitRepository: 'Not a Git repository.',
      loadingChanges: 'Loading changes…',
      noChangedFiles: 'No changed files.',
      loadingDiff: 'Loading diff…',
      binaryFileDiffNotShown: 'Binary file — diff not shown.',
      fileIsTooLargeTo: 'File is too large to diff.',
      addSelectionToChat: 'Add selection to chat',
      allChanges: 'All changes',
      diff: 'Diff',
      hideChangedFiles: 'Hide changed files',
      showChangedFiles: 'Show changed files',
      shiftF7: 'Shift+F7',
      previousChange: (value: unknown) => `Previous change (${value})`,
      previousChange2: 'Previous change',
      nextChangeF7: 'Next change (F7)',
      nextChange: 'Next change',
      openInEditor: 'Open in editor',
      ctrlCtrl: 'Ctrl+↑ / Ctrl+↓',
      changedFilesInThisDiff: 'Changed files in this diff',
      showUnchangedRegions: 'Show unchanged regions',
      collapseUnchangedRegions: 'Collapse unchanged regions',
      diffView: 'Diff view',
      sideBySide: 'Side by side',
      unified: 'Unified',
      showOneChangelist: 'Show one changelist',
      thatChangelistIsGone: 'That changelist is gone',
      renamedFrom: 'renamed from ',
      includeSChangesToIn: (name: unknown, relativePath: unknown) =>
        `Include ${name}\u2019s changes to ${relativePath} in the commit`,
      includeInTheCommit: (relativePath: unknown) => `Include ${relativePath} in the commit`,
      viewed: 'Viewed',
      showing: 'Showing ',
      showAll: 'Show all',
      loadingChangesU2026: 'Loading changes\\u2026',
      thisChangelist: 'this changelist',
      noChangesIn: (value: unknown) => `No changes in ${value}`,
      itsChangesWereCommittedMoved: 'Its changes were committed, moved or discarded.',
      showAllChanges: 'Show all changes',
      viewedOf: (viewed: unknown, total: unknown) => `${viewed} of ${total} viewed`,
    },
    // src/renderer/src/components/auxWindows/diffViewerSource.ts
    diffViewerSource: {
      cannotBeReachedFromThis: (machineName: unknown) => `${machineName} cannot be reached from this window.`,
    },
    // src/renderer/src/components/auxWindows/EditorFileTree.tsx
    editorFileTree: {
      allFiles: 'All files',
      changedFiles: 'Changed files',
      noChangedFiles: 'No changed files',
      copyPath: 'Copy path',
      showFiles: 'Show files',
      show: 'Show',
      collapseAll: 'Collapse all',
      collapseAllFolders: 'Collapse all folders',
      actionsFor: (name: unknown) => `Actions for ${name}`,
      filesIn: (rootName: unknown) => `Files in ${rootName}`,
      files: 'Files',
      findingTheFolder: 'Finding the folder…',
    },
    // src/renderer/src/components/auxWindows/ExternalEditorWindow.tsx
    externalEditorWindow: {
      closeTheEditorWindow: 'Close the editor window?',
      hasUnsavedChangesClosingDiscards: (name: unknown) => `${name} has unsaved changes. Closing discards them.`,
      filesHaveUnsavedChangesClosing: (length: unknown) =>
        `${length} files have unsaved changes. Closing discards them.`,
      discardAndClose: 'Discard and close',
      hideFiles: 'Hide files',
      showFiles: 'Show files',
      anAgentIsUsingThis: (name: unknown) => `${name}: an agent is using this`,
      unsavedChanges: 'Unsaved changes',
      close: (name: unknown) => `Close ${name}`,
      dockCurrentFileBackInto: 'Dock current file back into the workspace',
      dockIntoWorkspace: 'Dock into workspace',
      files: 'Files',
      openFiles: 'Open files',
      openFile: 'Open file…',
      openFileShortcut: (shortcut: unknown) => `Open file… (${shortcut})`,
      outsideThisWorkspace: 'Outside this workspace',
      outsideThisFolder: 'Outside this folder',
      resizeFiles: 'Resize files',
      markdownPreviewDisabledForLarge: 'Markdown preview disabled for large files',
      editMarkdownSource: 'Edit Markdown source',
      previewMarkdown: 'Preview Markdown',
      noFileOpen: 'No file open.',
      loading: 'Loading…',
      loadingImage: 'Loading image…',
    },
    // src/renderer/src/components/auxWindows/HunkGutter.tsx
    hunkGutter: {
      ownedBy: (ownerLabel: unknown) => `Owned by ${ownerLabel}`,
    },
    // src/renderer/src/components/auxWindows/hunkGutterModel.ts
    hunkGutterModel: {
      exclude: 'Exclude',
      include: 'Include',
      ownedBy: (ownerLabel: unknown) => ` — owned by ${ownerLabel}`,
      theChangeAtLineOf: (value: unknown, hunkGutterLine: unknown, relativePath: unknown, value2: unknown) =>
        `${value} the change at line ${hunkGutterLine} of ${relativePath}${value2}`,
    },
    tours: {
      // src/renderer/src/components/auxWindows/tours/TourMenu.tsx
      tourMenu: {
        recentTours: 'Recent tours',
        tours: 'Tours',
        noToursYet: 'No tours yet',
        closed: ' · closed',
      },
      // src/renderer/src/components/auxWindows/tours/useTourMode.tsx
      useTourMode: {
        theQuestionWasNotSent: 'The question was not sent.',
        newTourReady: 'New tour ready →',
      },
    },
  },
  backlog: {
    // src/renderer/src/components/backlog/BacklogDependenciesSection.tsx
    backlogDependenciesSection: {
      dependencies: 'Dependencies',
      thisItemIsInA: 'This item is in a dependency cycle. Remove a prerequisite to break it.',
      prerequisites: 'Prerequisites',
      blocks: 'Blocks',
      noItemMatchesRemoveOr: (slug: unknown) => `No item matches “${slug}” — remove or create it`,
      noMatchingItem: (slug: unknown) => `${slug}: no matching item`,
      removePrerequisite: (title: unknown) => `Remove prerequisite ${title}`,
      removeUnknownPrerequisite: (slug: unknown) => `Remove unknown prerequisite ${slug}`,
      remove: 'Remove',
      setPrerequisites: 'Set prerequisites',
      dependsOn: 'Depends on…',
      searchPrerequisiteItems: 'Search prerequisite items',
      noOtherItems: 'No other items.',
    },
    // src/renderer/src/components/backlog/BacklogFilterMenu.tsx
    backlogFilterMenu: {
      filterAndSortBacklog: 'Filter and sort backlog',
      filterAndSortFiltersActive: 'Filter and sort — filters active',
      filterAndSort: 'Filter and sort',
      view: 'View',
      sortBy: 'Sort by',
      group: 'Group',
    },
    // src/renderer/src/components/backlog/BacklogHandToAgentButton.tsx
    backlogHandToAgentButton: {
      handToAnAgent: (title: unknown) => `Hand ${title} to an agent`,
      handToAgent: 'Hand to agent',
      noAgentCLIIsInstalled: 'No agent CLI is installed.',
      reasoningEffort: 'Reasoning effort',
      openAgent: 'Open agent',
    },
    // src/renderer/src/components/backlog/BacklogItemContextMenu.tsx
    backlogItemContextMenu: {
      noRunningAgents: 'No running agents',
      unestimated: 'Unestimated',
      xS: (toLowerCase: unknown) => `XS · ${toLowerCase}`,
      xL: (toLowerCase: unknown) => `XL · ${toLowerCase}`,
      noPriority: 'No priority',
      noRiskSet: 'No risk set',
      backlogSelectionActionsItems: (selectionCount: unknown) => `Backlog selection actions: ${selectionCount} items`,
      noActionsForThisSelection: 'No actions for this selection',
      backlogItemActions: (title: unknown) => `Backlog item actions: ${title}`,
      sendToAgent: 'Send to agent',
      highlightColor: 'Highlight color',
      status: 'Status',
      setStatus: 'Set status',
      priority: 'Priority',
      setPriority: 'Set priority',
      size: 'Size',
      setSize: 'Set size',
      risk: 'Risk',
      setRisk: 'Set risk',
      moveToEpic: 'Move to epic',
      searchEpics: 'Search epics',
      searchEpicIDOrName: 'Search epic ID or name…',
      noEpicsYet: 'No epics yet.',
      newEpic: 'New epic…',
      removeFromEpic: 'Remove from epic',
      dependsOn: 'Depends on…',
      setPrerequisites: 'Set prerequisites',
      searchPrerequisiteItems: 'Search prerequisite items',
      noOtherItems: 'No other items.',
      clearPrerequisites: 'Clear prerequisites',
      openInEditor: 'Open in editor',
      revealInFiles: 'Reveal in Files',
      rename: 'Rename…',
      archiveEpic: 'Archive epic',
      archive: 'Archive',
      delete: 'Delete…',
    },
    // src/renderer/src/components/backlog/BacklogItemSearchPicker.tsx
    backlogItemSearchPicker: {
      clearItemSearch: 'Clear item search',
      noMatchingItems: 'No matching items.',
      moreMatch: (remaining: number) =>
        remaining === 1
          ? '1 more item matches. Type more to narrow the list.'
          : `${remaining} more items match. Type more to narrow the list.`,
    },
    // src/renderer/src/components/backlog/BacklogLinksSection.tsx
    backlogLinksSection: {
      links: 'Links',
      unlink: (label: unknown) => `Unlink ${label}`,
    },
    // src/renderer/src/components/backlog/BacklogMockupsSection.tsx
    backlogMockupsSection: {
      mockups: 'Mockups',
      notFoundUpdateOrRemove: (path: unknown) => `${path} not found — update or remove it`,
      missingNoFileOnDisk: (path: unknown) => `${path}: missing, no file on disk`,
      missing: 'Missing',
      removeMissingMockup: (path: unknown) => `Remove missing mockup ${path}`,
      foundInThisItem: 'Found in this item',
      removeMockup: (path: unknown) => `Remove mockup ${path}`,
      openInBrowser: 'Open in browser',
      openInBrowser2: (path: unknown) => `Open ${path} in browser`,
      remove: 'Remove',
      attachAMockup: 'Attach a mockup',
      attachMockup: 'Attach mockup…',
      searchMockupsOrTypeA: 'Search mockups or type a path…',
      searchMockupFiles: 'Search mockup files',
      mockupFiles: 'Mockup files',
      attachPath: 'Attach path',
    },
    // src/renderer/src/components/backlog/BacklogRow.tsx
    backlogRow: {
      epic: 'Epic',
      starred: 'Starred',
      ofComplete: (done: unknown, total: unknown) => `${done} of ${total} complete`,
      blockedByPrerequisites: 'Blocked by prerequisites',
      blocked: 'Blocked',
      ofRemainingBlockedByPrerequisites: (blocked: unknown, remaining: unknown, value: unknown) =>
        `${blocked} of ${remaining} remaining ${value} blocked by prerequisites`,
      waitingOnPrerequisites: 'Waiting on prerequisites',
      waiting: 'Waiting',
      openEpic: (title: unknown) => `Open epic: ${title}`,
      openEpic2: (title: unknown) => `Open epic ${title}`,
      epic2: (title: unknown) => `Epic: ${title}`,
      size: (value: unknown) => `Size: ${value}`,
      sizeUnestimated: 'Size unestimated',
      size2: (value: unknown) => `Size ${value}`,
      noPrioritySet: 'No priority set',
      priority: (value: unknown) => `Priority: ${value}`,
      priority2: (value: unknown) => `Priority ${value}`,
      expand: (title: unknown) => `Expand ${title}`,
      collapse: (title: unknown) => `Collapse ${title}`,
    },
  },
  commands: {
    // src/renderer/src/commands/commandRegistry.ts
    commandRegistry: {
      openSettings: 'Open settings',
      checkForUpdates: 'Check for updates',
      openCommandPalette: 'Open command palette',
      searchEverywhere: 'Search everywhere',
      goToFile: 'Go to file',
      openFile: 'Open file…',
      searchInFiles: 'Search in files',
      newChat: 'New chat',
      newChatWithoutAProject: 'New chat without a project',
      startChatAndStayOn: 'Start chat and stay on New chat',
      sendAndStartANew: 'Send and start a new chat',
      stashPromptOrOpenStashed: 'Stash prompt, or open stashed prompts',
      goToNextChatThat: 'Go to next chat that needs you',
      settleChatOrBringIt: 'Settle chat, or bring it back',
      regenerateChatTitle: 'Regenerate chat title',
      newConversation: 'New conversation',
      newTerminalAgent: 'New terminal agent',
      toggleModelPicker: 'Toggle model picker',
      cycleReasoningEffort: 'Cycle reasoning effort',
      continueChatInTerminal: 'Continue chat in terminal',
      restartAgentSession: 'Restart agent session',
      jumpToPreviousTurn: 'Jump to previous turn',
      jumpToNextTurn: 'Jump to next turn',
      replayConversation: 'Replay conversation',
      copyChat: 'Copy chat',
      copyChatAsMarkdown: 'Copy chat as Markdown',
      exportChatAsPDF: 'Export chat as PDF…',
      exportChatAsWordDocument: 'Export chat as Word document…',
      exportChatAsMarkdown: 'Export chat as Markdown…',
      findInChat: 'Find in chat',
      quoteSelectionInReply: 'Quote selection in reply',
      askASideQuestion: 'Ask a side question',
      switchWorkspaceForward: 'Switch workspace forward',
      switchWorkspaceBack: 'Switch workspace back',
      goBackRecentWorkspace: 'Go back (recent workspace)',
      goForwardRecentWorkspace: 'Go forward (recent workspace)',
      switchToWorkspace: (workspaceNumber: unknown) => `Switch to workspace ${workspaceNumber}`,
      toggleSidebar: 'Toggle sidebar',
      nextTab: 'Next tab',
      previousTab: 'Previous tab',
      closeLayoutTab: 'Close layout tab',
      reopenClosedTab: 'Reopen closed tab',
      revealWorkspaceFolder: 'Reveal workspace folder',
      togglePanel: 'Toggle panel',
      openInThePane: 'Open in the pane…',
      toggleFileExplorer: 'Toggle file explorer',
      toggleCodeEditor: 'Toggle code editor',
      toggleGitPanel: 'Toggle Git panel',
      toggleBacklog: 'Toggle backlog',
      showSubagents: 'Show subagents',
      toggleCanvas: 'Toggle canvas',
      gitManageWorktrees: 'Git: Manage worktrees',
      gitRefreshStatus: 'Git: Refresh status',
      gitFetchRemotes: 'Git: Fetch remotes',
      gitCommitStagedChanges: 'Git: Commit staged changes',
      gitShowDiffForThe: 'Git: Show diff for the selected file',
      gitDiscardChangesInThe: 'Git: Discard changes in the selected files',
      gitMoveTheSelectedFiles: 'Git: Move the selected files to another changelist',
      openPlainTerminal: 'Open plain terminal',
      focusTerminal: 'Focus terminal',
      findInTerminal: 'Find in terminal',
      jumpToPreviousPrompt: 'Jump to previous prompt',
      jumpToNextPrompt: 'Jump to next prompt',
      stopActiveTerminal: 'Stop active terminal',
      showUsage: 'Show usage',
      showUsageLimits: 'Show usage limits',
      diagnosticsPerformancePanel: 'Diagnostics: Performance panel',
    },
    // src/renderer/src/commands/keybindings.ts
    keybindings: {
      alt: 'Alt',
    },
  },
  diagnostics: {
    // src/renderer/src/components/diagnostics/DiagnosticsContent.tsx
    diagnosticsContent: {
      retainedReplay: 'Retained replay',
      warnings: 'Warnings',
      activity: 'Activity',
      lastOutput: 'Last output',
      workspace: 'Workspace',
      needsAttention: (label: unknown) => `${label} needs attention`,
      dashboard: 'Dashboard',
      memory: 'Memory',
      rendering: 'Rendering',
      terminals: 'Terminals',
      workspaces: 'Workspaces',
      subsystems: 'Subsystems',
      performanceDiagnostics: 'Performance Diagnostics',
      clearMemoryBaseline: 'Clear memory baseline',
      markCurrentMetricsAsBaseline: 'Mark current metrics as baseline',
      copyDiagnosticsReportToClipboard: 'Copy diagnostics report to clipboard',
      live: 'Live',
      runtimeVisible: 'Runtime-visible',
      hiddenVisible: 'Hidden+visible',
      largestReplay: 'Largest replay',
      diagnosticsSections: 'Diagnostics sections',
      estimatedMemoryUtilization: 'Estimated memory utilization',
      estimatedNonReclaimable: (usedBytes: unknown) => `${usedBytes} estimated non-reclaimable`,
      sampling: 'sampling…',
      reportedProcessMemory: 'Reported process memory',
      rendererMainChildren: (rendererRssBytes: unknown, mainRssBytes: unknown, childRssBytes: unknown) =>
        `renderer ${rendererRssBytes} · main ${mainRssBytes} · children ${childRssBytes}`,
      growthRSS: 'Growth (RSS)',
      overSSamples: (round: unknown, sampleCount: unknown) => `over ${round}s · ${sampleCount} samples`,
      peakThisSession: 'Peak this session',
      estimatedUtilization: (round: unknown) => `estimated utilization ${round}%`,
      justNow: 'just now',
      cPU: 'CPU',
      rendererMain: (rendererCpuPercent: unknown, mainCpuPercent: unknown) =>
        `renderer ${rendererCpuPercent}% · main ${mainCpuPercent}%`,
      openRenderingTabToSample: 'open Rendering tab to sample',
      mainThreadStalls: 'Main-thread stalls',
      openRenderingTabToObserve: 'open Rendering tab to observe',
      visibleHiddenVisible: (visibleTerminalCount: unknown, hiddenButVisibleCount: unknown) =>
        `${visibleTerminalCount} visible · ${hiddenButVisibleCount} hidden+visible`,
      seeTerminalsTab: 'see Terminals tab',
      collectingSamples: 'Collecting samples…',
      processes: 'Processes',
      kind: 'Kind',
      pID: 'PID',
      typeName: 'Type / name',
      cPU2: 'CPU %',
      reportedMemory: 'Reported memory',
      threads: 'Threads',
      fDs: 'FDs',
      processMetricsUnavailable: 'Process metrics unavailable.',
      memoryTrend: 'Memory trend',
      reportedProcessMemory2: 'Reported process memory ',
      rendererJSHeap: 'renderer JS heap ',
      estimatedSystemUtilization: 'Estimated system utilization',
      estimatedNonReclaimable2: ' estimated non-reclaimable)',
      estimatedAvailable: 'estimated available ',
      rendererRSSOverRecentSamples: 'Renderer RSS over recent samples',
      gPURSSOverRecentSamples: 'GPU RSS over recent samples',
      rendererJSHeapOverRecent: 'Renderer JS heap over recent samples',
      growth: 'Growth (',
      sRSS: 's): RSS',
      rSSIsGrowing: 'RSS is growing',
      peakThisSessionReportedMemory: 'Peak this session: reported memory ',
      estimatedUtilization2: 'estimated utilization ',
      vsBaseline: 'vs baseline (',
      total: 'Δ total ',
      renderer: 'Δ renderer ',
      heap: 'Δ heap ',
      longTasksMainThreadStalls: 'Long tasks (main-thread stalls > 50ms, last ',
      longTasksRecorded: 'Long tasks recorded',
      count: 'Count ',
      blocking: 'Blocking ',
      max: 'Max ',
      renderingCadenceFramesLast: 'Rendering cadence (frames, last ',
      frameRateBelow50: 'Frame rate below 50',
      fPS: 'FPS ',
      longFramesRecorded: 'Long frames recorded',
      longFrames: 'Long frames ',
      frameDurationsMs: 'Frame durations (ms)',
      perfEvents: 'Perf events (',
      scope: 'Scope',
      event: 'Event',
      count2: 'Count',
      p50Ms: 'p50 ms',
      p95Ms: 'p95 ms',
      maxMs: 'Max ms',
      lastMs: 'Last ms',
      noPerfEventsYet: 'No perf events yet.',
      terminals2: 'Terminals (',
      sort: 'Sort',
      sortTerminalsBy: 'Sort terminals by',
      agentTerm: 'Agent / term',
      alive: 'Alive',
      vis: 'Vis',
      retained: 'Retained',
      limit: 'Limit',
      tier: 'Tier',
      runtimeVisibleButWorkspaceIs: 'Runtime-visible but workspace is hidden',
      noTerminalSessions: 'No terminal sessions.',
      reapedTerminals: 'Reaped terminals (',
      reaped: 'Reaped',
      reason: 'Reason',
      idleUnseen: 'Idle / unseen',
      nothingReapedYetThisSession: 'No terminals cleaned up this session.',
      workspaces2: 'Workspaces (',
      active: 'Active',
      idle: 'Idle',
      hiddenVis: 'Hidden+vis',
      liveFor: 'Live for',
      terminalsVisibleWhileTheWorkspace: 'Terminals visible while the workspace is hidden',
      noWorkspaceTerminals: 'No workspace terminals.',
      terminalSubsystem: 'Terminal subsystem',
      scrollback: 'Scrollback: ',
      instances: ' instances ·',
      lines: ' lines · ~',
      writeTotal: 'Write total ',
      hiddenTerminalsAreWriting: 'Hidden terminals are writing',
      iPCThroughput: 'IPC throughput ',
      channel: 'Channel',
      callsS: 'Calls/s',
      outS: 'Out/s',
      eventsS: 'Events/s',
      inS: 'In/s',
      totalCalls: 'Total calls',
      iPCAccountingNeedsDiagnosticsOn: 'IPC accounting needs diagnostics on (dev or SPRINTENGINE_DIAGNOSTICS=1).',
      recentReplayProfiles: 'Recent replay profiles (',
      when: 'When',
      session: 'Session',
      payload: 'Payload',
      writes: 'Writes',
      totalMs: 'Total ms',
      maxWriteMs: 'Max write ms',
      liveBuffered: 'Live buffered',
      noReplayProfilesHereThey: 'No replay profiles here. They record in the window that owns the terminal.',
    },
    // src/renderer/src/components/diagnostics/DiagnosticsOverlay.tsx
    diagnosticsOverlay: {
      performanceDiagnostics: 'Performance diagnostics',
      openDiagnosticsInASeparate: 'Open diagnostics in a separate window',
      popOut: 'Pop out ⧉',
      closeDiagnostics: 'Close diagnostics',
      close: 'Close',
    },
  },
  environments: {
    // src/renderer/src/components/environments/NotOnMachineYet.tsx
    notOnMachineYet: {
      thisChatSFolderIs: (machine: unknown) => `This chat's folder is on ${machine} and can't be browsed from here.`,
      onCannotBeOpened: (what: unknown, machine: unknown) => `${what} on ${machine} can't be opened from here.`,
      folderNotReached: (machine: unknown) => `Can't reach this chat's folder on ${machine}`,
    },
    // src/renderer/src/components/environments/SshPromptDialog.tsx
    sshPromptDialog: {
      studioHasnTConnectedTo: "BuildDog hasn't connected to ",
      beforeCheckThisFingerprintWith: ' before. Check this fingerprint with its owner before trusting it.',
      host: 'Host',
      keyFingerprint: ' key fingerprint',
      sshOr: 'ssh or ',
      thisComputerSOpenSSHIs:
        "This computer's OpenSSH is older than 8.4, so BuildDog can't tell if this comes from ssh here or from",
      answerOnlyIfYouExpected: '. Answer only if you expected it.',
      touchYourSecurityKeyTo: 'Touch your security key to sign in to ',
      openInBrowser: 'Open in browser',
      answer: 'Answer',
      password: 'Password',
      code: 'Code',
      passphrase: 'Passphrase',
      cancel: 'Cancel',
    },
  },
  extensions: {
    // src/renderer/src/components/extensions/buildExtensionPaletteProvider.ts
    buildExtensionPaletteProvider: {
      buildYourOwnExtension: 'Build your own extension',
    },
    // src/renderer/src/components/extensions/ExtensionEditorView.tsx
    extensionEditorView: {
      // The file view's words in a chat, for the same two moments.
      changedOnDisk: 'This file changed on disk since you opened it. Your edits are not saved.',
      goneOnDisk: 'This file is gone from disk. Your edits are not saved.',
      reload: 'Load the file from disk',
      keepMine: 'Save mine over it',
      couldNotSave: 'Could not save',
      couldNotOpen: (editor: unknown) => `${editor} could not open this file`,
      openInTextEditor: 'Open in the text editor',
      loading: 'Opening…',
      saving: 'Saving…',
      saved: 'Saved',
      unsaved: 'Not saved yet',
      readOnly: 'Read only',
      save: 'Save',
      by: (editor: unknown, extension: unknown) => `${editor}, from ${extension}`,
      frameTitle: (editor: unknown, file: unknown) => `${editor}: ${file}`,
      unsavedTitle: (file: unknown) => `Save the changes to ${file}?`,
      unsavedBody:
        'These changes are not saved yet, and leaving this editor would lose them. Save them first, or discard them.',
      discard: 'Discard',
      stay: 'Cancel',
      unsentTitle: 'Could not retrieve the latest edits',
      unsentBody:
        'The custom editor timed out. Previously synced edits are kept, but newer unsaved edits will be lost if you continue.',
      dropUnsent: 'Discard unsent changes and continue',
    },
    // src/renderer/src/components/extensions/EditorViewPicker.tsx
    editorViewPicker: {
      openWith: 'Open with…',
      openWithFor: (file: unknown) => `Open ${file} with`,
      textEditor: 'Text editor',
      fromExtension: (editor: unknown, extension: unknown) => `${editor} (${extension})`,
      current: 'Open now',
    },
    // src/renderer/src/components/extensions/ExtensionTrustReview.tsx
    extensionTrustReview: {
      unsignedPluginSkillsReviewBefore: 'Unsigned plugin skills — review before trusting',
      skillsAreInstructionsYourAgents:
        'Skills are instructions your agents follow. This plugin is unsigned; trusting it adds the skills below to this workspace.',
      unsignedExtensionReviewBeforeTrustin: 'Unsigned extension — review before trusting',
      unsignedSoItsPublisherAnd:
        'Unsigned, so its publisher and contents can’t be verified. It installs with the app’s access, not in a sandbox.',
      verifiedExtensionReviewWhatIt: 'Verified extension — review what it adds',
      signedByATrustedPublisher: 'Signed by a trusted publisher. It installs with the access below.',
      communityExtensionReviewItsAccess: 'Community extension — review its access',
      unverifiedPublisherItsCodeRuns: 'Unverified publisher. Its code runs with the app’s access, not in a sandbox.',
      signingKey: 'Signing key',
      accessItRequests: 'Access it requests',
      adds: 'Adds ',
      toTheWorkspace: ' to the workspace',
    },
    // src/renderer/src/components/extensions/ExtensionsPage.tsx
    extensionsPage: {
      extensions: 'Extensions',
      all: 'All',
      plugins: 'Plugins',
      mcpServers: 'MCP servers',
      skills: 'Skills',
      searchExtensions: 'Search extensions, plugins, MCP servers and skills',
      searchPlaceholder: 'Search extensions, plugins, MCP servers and skills',
      browseCatalogue: 'Browse catalogue',
      browseCatalogueWithNews: (count: unknown) => `Browse catalogue, ${count} new`,
      showWhich: 'Show',
      noExtensions: 'No extensions are installed.',
      noPlugins: 'No plugins are installed in this project.',
      noProjectForPlugins: 'Open a chat in a project to see its plugins.',
      noMcpServers: 'No MCP servers yet.',
      noSkills: 'No skills are installed in this project.',
      nothingMatches: (query: unknown) => `Nothing matches “${query}”.`,
      showAll: (count: unknown) => `Show all ${count}`,
      buildOne: 'Build one',
      addAServer: 'Add a server',
      open: 'Open',
      openNamed: (name: unknown) => `Open ${name}`,
      skill: 'skill',
      skillsLower: 'skills',
      mcpServer: 'MCP server',
      mcpServersLower: 'MCP servers',
      signIn: 'Sign in',
      retry: 'Retry',
      turnOn: 'Turn on',
      working: 'Working',
      finishSigningIn: 'Finish signing in in your browser.',
      thatDidNotWork: 'That did not work.',
      useServer: (name: unknown) => `Use ${name}`,
    },
    components: {
      // src/renderer/src/components/extensions/components/componentsContent.tsx
      componentsContent: {
        yes: 'Yes',
        no: 'No',
      },
      // src/renderer/src/components/extensions/components/componentsTable.tsx
      componentsTable: {
        yes: 'Yes',
        no: 'No',
        loadingMore: 'Loading more…',
        loading: 'Loading',
      },
      // src/renderer/src/components/extensions/components/componentsTree.tsx
      componentsTree: {
        loading: 'Loading',
      },
      // src/renderer/src/components/extensions/components/ComponentsPanelHost.tsx
      componentsPanelHost: {
        hitAnError: (name: unknown) => `${name} hit an error`,
        couldNotLoad: 'This panel could not load',
        loadingThePanel: 'Loading the panel',
        dismiss: 'Dismiss',
        saveDidNotLoad: 'This save did not load; the last version that did is shown',
        panelStopped: 'This panel stopped; the last view it drew is shown',
        reloaded: 'Reloaded',
      },
      // src/renderer/src/components/extensions/components/ComponentsShotApp.tsx
      componentsShotApp: {
        couldNotLoad: 'This panel could not load',
      },
    },
    // src/renderer/src/components/extensions/ExtensionSettingsForm.tsx
    extensionSettingsForm: {
      couldNotRead: 'These settings could not be read',
      wasNotChanged: (title: unknown) => `${title} was not changed`,
      readOnly:
        'This connection isn’t allowed to read or change BuildDog’s settings, so each setting shows its default and can’t be changed here.',
      resetToDefault: (title: unknown) => `Reset ${title} to default`,
      resetToDefaultLabel: 'Reset to default',
    },
    // src/renderer/src/components/extensions/ExtensionSurfaceMount.tsx
    extensionSurfaceMount: {
      notAvailableHere: 'This extension is not available here',
      unavailableBody:
        'It is off, not approved yet, or not installed on the copy of BuildDog this window is connected to.',
    },
    // src/renderer/src/components/extensions/extensionOpener.ts
    extensionOpener: {
      wantsToOpen: (name: unknown, host: unknown) => `${name} wants to open ${host}`,
      open: 'Open',
      alwaysAllow: (host: unknown) => `Always allow ${host}`,
      cancel: 'Cancel',
    },
  },
  find: {
    // src/renderer/src/components/find/FindBar.tsx
    findBar: {
      find: 'Find',
      previousMatch: 'Previous match',
      nextMatch: 'Next match',
      closeFind: 'Close find',
    },
  },
  hooks: {
    // src/renderer/src/hooks/useDeleteSettledChats.tsx
    useDeleteSettledChats: {
      theChatWasNotDeleted: 'The chat was not deleted',
      theChatsWereNotDeleted: 'The chats were not deleted',
    },
    // src/renderer/src/hooks/useEnvironmentReach.ts
    useEnvironmentReach: {
      connecting: (called: unknown) =>
        `Connecting to ${called}… Messages you send will queue and send once it connects.`,
      offline: (called: unknown) =>
        `${called} can't be reached. Messages you send will queue and send once it reconnects.`,
      notConnected: (called: unknown) =>
        `${called} isn't connected. Messages you send will wait until you connect it in Settings → Machines.`,
      signedOut: (called: unknown) => `${called} rejected this device. Reconnect or re-pair it in Settings → Machines.`,
      forgotten: (called: unknown) => `${called} was removed from Settings → Machines, so this chat can't reconnect.`,
    },
    // src/renderer/src/hooks/useExtensionOpenRequests.ts
    useExtensionOpenRequests: {
      noRoomForAnotherTab:
        'The workspace this BuildDog window shows has no room for another tab: close one and try again.',
      couldNotOpen: (detail: unknown) => `This BuildDog window could not open it: ${detail}`,
    },
    // src/renderer/src/hooks/environments.double.ts
    environmentsDouble: {
      notAvailable: 'Not available.',
    },
    // src/renderer/src/hooks/useWorkspaceFolderStatus.ts
    useWorkspaceFolderStatus: {
      couldnTRestoreThisChat: 'Couldn’t restore this chat’s worktree.',
      failedToCheckWorkspaceFolder: 'Failed to check workspace folder.',
    },
  },
  htmlArtifact: {
    // src/renderer/src/components/htmlArtifact/HtmlArtifactFrame.tsx
    htmlArtifactFrame: {
      fit: 'Fit',
      preview: 'Preview',
      source: 'Source',
      viewMode: 'View mode',
      viewportWidth: 'Viewport width',
      zoomPercent: (round: unknown) => `Zoom ${round} percent`,
      reload: 'Reload',
      reloadPreview: 'Reload preview',
      copied: 'Copied',
      copyPath: 'Copy path',
      scriptsOn: 'Scripts on',
      allowInteractiveDemo: 'Allow interactive demo',
      preview2: (pageTitle: unknown) => `Preview · ${pageTitle}`,
      buildingThisPage: 'Building this page…',
      thisFileIsnTOn: 'This file isn’t on disk',
      itMayHaveBeenRemoved: 'It may have been removed or not written yet. Pick another file, or reload.',
      thisFileCanTBe: 'This file can’t be previewed',
      loadingPreview: 'Loading preview…',
    },
  },
  highlight: {
    // src/renderer/src/lib/highlight/contributedHighlight.ts
    contributedHighlight: {
      stopped: (name: unknown) => `${name}’s highlighting stopped`,
    },
    // src/renderer/src/lib/highlight/grammarTokenizer.ts
    grammarTokenizer: {
      grammarNotLoaded: 'The grammar is not loaded.',
    },
    // src/renderer/src/lib/highlight/grammarHost.ts
    grammarHost: {
      noTokens: 'The highlighter returned no tokens.',
      tookTooLong: (budgetMs: unknown) =>
        `Its grammar took longer than ${budgetMs} ms, so its highlighting is off until the window reloads.`,
      stoppedTheHighlighter:
        'Its grammar stopped the highlighter, so its highlighting is off until the window reloads.',
      couldNotBeUsed: (message: unknown) => `Its grammar could not be used: ${message}`,
    },
  },
  modules: {
    // src/renderer/src/modules/extension-frame-host.ts
    extensionFrameHost: {
      openingNeedsAPress: 'Opening a URL needs a press on one of BuildDog’s controls, in a components panel.',
      documentTooLarge: 'A document is at most 1 MiB of text or 768 KiB of bytes.',
      persistedWriteTooLarge: (kib: unknown) => `A persisted write is at most ${kib} KiB.`,
      messageTooLarge: 'A message from a frame is at most 64 KiB.',
      tooManyMessages: 'This frame sent too many messages; try again shortly.',
      onlyCustomEditor: 'Only a custom editor has a document.',
    },
    // src/renderer/src/modules/extension-editor-session.ts
    extensionEditorSession: {
      documentNotOpen: 'The document is not open yet.',
      readOnly: 'This document is read only.',
      editShape: (kind: unknown) => `An edit is { baseVersion, content } with ${kind} content.`,
      fileChanged: 'The file changed outside this editor. Edit the latest version.',
      changesNotSent:
        "The editor didn't send its latest changes in time, so nothing was saved. Your changes are still here.",
    },
    // src/renderer/src/modules/extension-editor-controller.ts
    extensionEditorController: {
      notDrawn: 'The editor is not drawn yet.',
      notDrawnNothingSaved: 'The editor is not drawn, so nothing was saved.',
      changesNotSent: "The editor didn't send its latest changes in time, so it stays open. Try again in a moment.",
    },
    // src/renderer/src/modules/extension-contributions.tsx
    extensionContributions: {
      notAvailableHere: (title: unknown) => `${title} is not available here.`,
      didNotRun: (title: unknown) => `${title} did not run.`,
    },
    // src/renderer/src/modules/agent-runtime-module.ts
    agentRuntimeModule: {
      openTheChat: 'Open the chat',
      open: 'Open',
      copyMessage: 'Copy message',
      plugins: 'Plugins',
      skills: 'Skills',
    },
    // src/renderer/src/modules/backlog-reader.ts
    backlogReader: {
      workspaceHasNoProjectFolder: (workspaceId: unknown) =>
        `Workspace "${workspaceId}" has no project folder, so it has no Backlog.`,
      couldnTReadTheBacklog: (workspaceId: unknown, value: unknown) =>
        `Couldn't read the Backlog for "${workspaceId}"${value}`,
      couldnTFindWorkspace: (workspaceId: unknown, value: unknown) =>
        `Couldn't find workspace "${workspaceId}": ${value}`,
    },
    // src/renderer/src/modules/design-module.ts
    designModule: {
      design: 'Design',
    },
    // src/renderer/src/modules/index.ts
    index: {
      noOpenWorkspace: (workspaceId: unknown) => `No open workspace "${workspaceId}".`,
      theWorkspaceHasNoFolder: 'The workspace has no folder.',
      workspaceGitInformationIsNot: 'Workspace git information is not available here.',
    },
    // src/renderer/src/modules/ModuleContributionBoundary.tsx
    moduleContributionBoundary: {
      hitAProblemAndStopped: (label: unknown) => `${label} hit a problem and stopped.`,
      from: (moduleId: unknown) => `From ${moduleId}`,
      tryAgain: 'Try again',
    },
    // src/renderer/src/modules/registry-snapshot.ts
    registrySnapshot: {
      moduleIsNotEnabledSettings: (id: unknown) => `Extension "${id}" is not turned on (Settings → Extensions).`,
    },
    // src/renderer/src/modules/renderer-host.ts
    rendererHost: {
      theBacklogModuleIsDisabled: 'Backlog is turned off.',
      workspaceGitInformationIsNot: 'Workspace git information is not available yet.',
      theWorkspaceSGitInformation: "The workspace's git information could not be read.",
      moduleDoesNotDeclareThe: (moduleId: unknown) =>
        `Extension "${moduleId}" was not approved for "conversation:own", so it cannot open a chat and send its prompt.`,
      moduleDeclaresNeitherChatDraft: (moduleId: unknown) =>
        `Extension "${moduleId}" was approved for neither "chat:draft" nor "conversation:own", so it cannot open a chat.`,
      thisWindowCannotOpenA: 'This window cannot open a chat yet.',
      onlyAnAbsoluteHttpS: 'Only an absolute http(s) URL can be opened.',
      thisWindowCannotOpenLinks: 'This window cannot open links yet.',
      couldNotOpenTheLink: 'Could not open the link.',
      thisWindowHasNoStudio: 'This window has no BuildDog connection for extension calls.',
    },
  },
  onboarding: {
    // src/renderer/src/components/onboarding/agentConfigAdoption.tsx
    agentConfigAdoption: {
      bringingOverYourExistingSetup: 'Bringing over your existing setup…',
      adoptionFailed: 'Adoption failed',
      couldnTBringOverYour: 'Couldn’t bring over your existing setup.',
      adoptedExistingSetup: 'Adopted existing setup',
    },
    // src/renderer/src/components/onboarding/conversationImport.ts
    conversationImport: {
      couldnTImport: (message: unknown) => `Couldn't import: ${message}`,
      thoseConversationsAreAlreadyChats: 'Those conversations are already chats here.',
      failed: (countNoun: unknown) => `${countNoun} failed. `,
    },
    // src/renderer/src/components/onboarding/ConversationImportCard.tsx
    conversationImportCard: {
      bringYourConversations: 'Bring your conversations',
      youRanInTheTerminal: ' you ran in the terminal (',
      eachBecomesAChatWith: '). Each becomes a chat with its history and continues the same session.',
      notNow: 'Not now',
    },
    // src/renderer/src/components/onboarding/ConversationImportPicker.tsx
    conversationImportPicker: {
      couldnTImport: (value: unknown) => `Couldn’t import: ${value}`,
      lookingForSavedSessions: 'Looking for saved sessions…',
      couldnTReadSavedSessions: 'Couldn’t read saved sessions: ',
      noClaudeCodeOrCodex: 'No Claude Code or Codex sessions to import.',
      foldersWithSavedSessions: 'Folders with saved sessions',
      hideSessions: 'Hide sessions',
      chooseSessions: 'Choose sessions',
      hide: 'Hide',
      choose: 'Choose',
      sessionsIn: (value: unknown, name: unknown) => `${value} sessions in ${name}`,
      sessionsIn2: (name: unknown) => `Sessions in ${name}`,
    },
    // src/renderer/src/components/onboarding/FirstRunCliCard.tsx
    firstRunCliCard: {
      setUpAnAgentCLI: 'Set up an agent CLI',
      noAgentCLIIsInstalled: 'No agent CLI is installed. Install one to start.',
      noAgentCLIsAreAvailable: 'No agent CLIs are available to install.',
      installing: 'Installing',
      notNow: 'Not now',
    },
    // src/renderer/src/components/onboarding/useConversationImportScan.ts
    useConversationImportScan: {
      thisWindowReachesNoStudio: "This window can't reach BuildDog.",
    },
  },
  palette: {
    // src/renderer/src/components/palette/ConversationResultRow.tsx
    conversationResultRow: {
      pullRequest: (number: unknown) => `Pull request ${number}`,
    },
    // src/renderer/src/components/palette/InstalledSkillsPanel.tsx
    installedSkillsPanel: {
      couldNotReadInstalledSkills: 'Could not read installed skills.',
      installedSkills: 'Installed skills',
      backToInstalledSkills: 'Back to installed skills',
      moveToTrash: 'Move to Trash',
      cancel: 'Cancel',
      useInAgent: 'Use in agent',
      showFolder: 'Show folder',
      remove: 'Remove…',
      refresh: 'Refresh',
      browseSkills: 'Browse skills',
      installedSkillsByScope: 'Installed skills by scope',
      focusAnAgentToSee: 'Focus an agent to see its installed skills.',
      readingInstalledSkills: 'Reading installed skills ',
      readingInstalledSkills2: 'Reading installed skills',
      projectSkills: 'Project skills',
      globalSkills: 'Global skills',
      showMore: 'Show more',
      runningAgentsMayNeedARestart:
        'Agents that are already running may need a restart before they see a skill you add or remove.',
    },
    // src/renderer/src/components/palette/scheduledAgentsCommands.ts
    scheduledAgentsCommands: {
      resumeScheduledAgents: 'Resume scheduled agents',
      pauseAllScheduledAgents: (toLowerCase: unknown, slice: unknown) =>
        `Pause all scheduled agents ${toLowerCase}${slice}`,
      pauseAllScheduledAgents2: 'Pause all scheduled agents',
      until: (hint: unknown) => `Until ${hint}.`,
      resume: 'Resume',
      pause: 'Pause',
      schedule: (value: unknown, title: unknown) => `${value} schedule: ${title}`,
    },
  },
  panels: {
    // src/renderer/src/components/panels/terminalAgent/ReturnedPromptRows.tsx
    returnedPromptRows: {
      copyMessage: 'Copy message',
    },
    agentChat: {
      // src/renderer/src/components/panels/agentChat/agentNoticeRow.tsx
      agentNoticeRow: {
        itsStartWasCutTo: "Earlier text was truncated. Open the agent's chat to see the full reply.",
      },
      // src/renderer/src/components/panels/agentChat/chatPills.tsx
      chatPills: {
        rowLabel: 'What this chat has going on',
        hide: 'Hide agent activity',
        close: 'Close',
        showPills: 'See agent activity',
        openInPanel: 'Open in panel',
        agentsWord: (count: number) => (count === 1 ? 'agent' : 'agents'),
        agentsWorking: (count: number) => (count === 1 ? '1 sub-agent working' : `${count} sub-agents working`),
        // Said after a pill's name while its state needs the person, which its colour says too.
        agentsWaiting: (count: number) => `${count} waiting on you`,
        workflowAgentsFailed: (count: number) => (count === 1 ? '1 agent failed' : `${count} agents failed`),
        scheduledNotSent: (count: number) => (count === 1 ? '1 did not send' : `${count} did not send`),
        needsYou: (name: string, why: string) => `${name}, ${why}`,
        tasks: 'Tasks',
        tasksPill: (completed: number, total: number) => `Tasks, ${completed} of ${total} done`,
        ofDone: (completed: number, total: number) => `${completed} of ${total} done`,
        taskList: (completed: number, total: number) => `Task list, ${completed} of ${total} done`,
        now: (current: string) => `Now: ${current}`,
        allDone: 'Every task done',
        stepDone: 'Done',
        stepInProgress: 'In progress',
        stepPending: 'Pending',
        goal: 'Goal',
        goalPill: (status: string, objective: string) => `Goal, ${status.toLowerCase()}: ${objective}`,
        workingTowardTheGoal: 'Working toward the goal',
        pullRequests: 'Pull requests',
        pullRequestPill: (number: number, state: string, more: number) =>
          more > 0 ? `Pull request #${number}, ${state}, and ${more} more` : `Pull request #${number}, ${state}`,
        stopWatching: 'Stop watching',
        running: 'Running',
        runningPill: (servers: number, tasks: number) =>
          [
            servers > 0 ? (servers === 1 ? '1 server' : `${servers} servers`) : null,
            tasks > 0 ? (tasks === 1 ? '1 background task' : `${tasks} background tasks`) : null,
          ]
            .filter(Boolean)
            .join(' and ') + ' running',
        servers: 'Servers',
        serverMenu: (title: string) => `${title}: open, copy or stop`,
        backgroundWork: 'Shells and monitors',
        stopBackgroundWork: 'Stop the shells and monitors',
        wakesTheAgent: 'Wakes the agent',
        taskKind: { command: 'Command', monitor: 'Monitor', task: 'Background task' } as Record<
          'command' | 'monitor' | 'task',
          string
        >,
        stop: 'Stop',
        stopping: 'Stopping…',
        scheduled: 'Scheduled',
        scheduledMessages: 'Scheduled messages',
        scheduledPill: (count: number) => (count === 1 ? '1 scheduled message' : `${count} scheduled messages`),
        nextScheduled: (when: string, text: string) => `Next: ${when} · ${text}`,
        knowledge: 'Knowledge',
        knowledgeBase: 'Knowledge base',
        knowledgePill: (location: string) => `Knowledge base: ${location}`,
        startedBy: (name: string) => `started by ${name}`,
      },
      // src/renderer/src/components/panels/agentChat/workflowBoard.tsx (the phone reads these too)
      workflows: {
        workflow: 'Workflow',
        pill: (name: string, done: number, total: number, running: number) =>
          total > 0 ? `Workflow ${name}, ${done} of ${total} done` : `Workflow ${name}, ${running} running`,
        running: (count: number) => `${count} running`,
        row: (name: string) => `Workflow ${name}`,
        rowProgress: (done: number, total: number, running: number) =>
          total > 0 ? `${done} of ${total} done, ${running} running` : `${running} running`,
        counts: (done: number, total: number, running: number, queued: number) =>
          `${done} of ${total} done · ${running} running · ${queued} queued`,
        queued: 'Queued',
        runningColumn: 'Running',
        done: 'Done',
        stop: 'Stop workflow',
        stopping: 'Stopping…',
        stopFailed: (why: string) => `The workflow did not stop: ${why}`,
        ended: { completed: 'Finished', failed: 'Failed', stopped: 'Stopped' } as Record<
          'completed' | 'failed' | 'stopped',
          string
        >,
        state: {
          queued: 'queued',
          running: 'running',
          done: 'done',
          failed: 'failed',
          cancelled: 'cancelled',
          skipped: 'skipped',
        } as Record<'queued' | 'running' | 'done' | 'failed' | 'cancelled' | 'skipped', string>,
        agents: (count: number) => (count === 1 ? '1 agent' : `${count} agents`),
        noAgentList: 'Claude Code didn’t report this workflow’s agents.',
        transcriptsUnreadable: 'Its agents’ transcripts couldn’t be read.',
        notInChat: 'This workflow is not in the chat any more.',
        cantTakeMessages: 'A workflow’s agents can’t take messages',
        board: (name: string) => `Workflow ${name}`,
        card: (label: string, state: string) => `${label}, ${state}`,
      },
      // src/renderer/src/components/panels/agentChat/chatSkills.tsx (the phone reads these too)
      chatSkills: {
        skills: 'Skills',
        cardLabel: 'Skills this chat can use',
        pill: (count: number | null) =>
          count === null
            ? 'Skills'
            : count === 1
              ? 'Skills, 1 this chat can use'
              : `Skills, ${count} this chat can use`,
        pillTip: (recent: readonly string[]) =>
          recent.length ? `Recent: ${recent.join(', ')}` : 'Every skill this chat can use',
        search: (count: number) =>
          count > 0 ? `Search ${count} ${count === 1 ? 'skill' : 'skills'}` : 'Search skills',
        recent: 'Recent',
        yourSkills: 'Your skills',
        addSkills: 'Add skills',
        mcpServers: 'MCP servers',
        close: 'Close',
        reading: 'Reading the skills this chat can use…',
        couldNotRead: (error: string) => `Could not list the skills: ${error}`,
        none: 'This chat’s agent has no skills yet. Add skills to give it some.',
        noMatch: (query: string) => `No skill matches “${query}”.`,
      },
      // src/renderer/src/components/panels/agentChat/chatMcp.tsx (the phone reads these too)
      chatMcp: {
        mcp: 'MCP',
        /** The app's own server, by the name people know it by. */
        appServer: 'BuildDog MCP',
        cardLabel: 'MCP servers this chat can use',
        pill: (connected: number, total: number) =>
          connected === 0
            ? `MCP, ${total === 1 ? '1 server' : `${total} servers`}, none connected`
            : `MCP, ${connected === 1 ? '1 server' : `${connected} servers`} connected`,
        pillTip: (names: readonly string[]) => (names.length ? `Connected: ${names.join(', ')}` : 'None connected'),
        // Before any server's state is known (and always for an agent that never says): the servers by name.
        pillServers: (total: number) => `MCP, ${total === 1 ? '1 server' : `${total} servers`}`,
        // Said after the button's name while a server failed or waits on a sign-in.
        needsAction: (count: number) => (count === 1 ? '1 needs attention' : `${count} need attention`),
        serversTip: (names: readonly string[]) => names.join(', '),
        search: 'Search servers and tools',
        addServer: 'Add a server',
        close: 'Close',
        state: {
          connected: 'Connected',
          pending: 'Connecting',
          'needs-auth': 'Needs sign-in',
          failed: 'Failed',
          disabled: 'Off',
        } as Record<'connected' | 'pending' | 'needs-auth' | 'failed' | 'disabled', string>,
        notReported: 'Not reported yet',
        tools: (count: number) => (count === 1 ? '1 tool' : `${count} tools`),
        fromPlugin: (plugin: string) => `from the ${plugin} plugin`,
        skillsFromPlugin: 'Skills from the same plugin',
        toolsHeading: 'Tools',
        readOnly: 'read-only',
        destructive: 'destructive',
        moreTools: (count: number) => `${count} more`,
        noTools: 'It offers no tools.',
        noMatchingTools: (query: string) => `None of its tools match “${query}”.`,
        toolsNotListed: 'This agent doesn’t list its tools.',
        signIn: 'Sign in',
        retry: 'Retry',
        finishSignIn: 'Finish signing in in your browser.',
        actionFailed: (message: string) => `That did not work: ${message}`,
        reading: 'Reading this chat’s MCP servers…',
        couldNotRead: (error: string) => `Could not list the MCP servers: ${error}`,
        none: 'This chat’s agent has no MCP servers.',
        noMatch: (query: string) => `No server or tool matches “${query}”.`,
      },
      // src/renderer/src/components/panels/agentChat/chatActions.tsx (the phone reads the names too)
      chatActions: {
        thisChat: 'This chat',
        name: {
          compact: 'Compact',
          handoff: 'Hand off to a new session',
          fork: 'Fork from…',
          rewind: 'Rewind to…',
          sideQuestion: 'Side question',
          terminal: 'Continue in a terminal',
        } as Record<'compact' | 'handoff' | 'fork' | 'rewind' | 'sideQuestion' | 'terminal', string>,
        description: {
          compact: 'Summarise the conversation so far to free up context.',
          handoff:
            'A fresh session carries on from a file of this conversation’s messages. Your history here stays, above a divider.',
          fork: 'A second chat that holds this one up to one of your messages, with that message ready to send again.',
          rewind:
            'Take the conversation back to before one of your messages, and put that message back in the box. Files stay as they are unless you restore them.',
          sideQuestion: 'Ask about the chat without adding to it or stopping the agent.',
          terminal: 'Carry on in the agent’s own terminal, from where the chat is.',
        } as Record<'compact' | 'handoff' | 'fork' | 'rewind' | 'sideQuestion' | 'terminal', string>,
        contextUsed: (percent: number) => `${percent}% of context used`,
        allActions: 'All actions for this chat…',
        afterThisTurn: 'After this turn',
        noMessagesYet: 'None of your messages to go back to yet',
        forkFromTitle: 'Fork from',
        rewindToTitle: 'Rewind to',
        actions: 'Actions',
        close: 'Close',
        noActions: 'Nothing to do to this chat from here.',
        rewindDialogTitle: 'Rewind to before this message?',
        rewindConfirm: 'Rewind',
      },
      // src/renderer/src/components/panels/agentChat/changedFilesCard.tsx
      changedFilesCard: {
        undoThisRevertAndReplace: 'Undo this revert and replace later changes?',
        undoThisRevert: 'Undo this revert?',
        revertToBeforeThisTurn: 'Revert to before this turn?',
        replaceLaterChanges: 'Replace later changes',
        undoRevert: 'Undo revert',
        revertFiles: 'Revert files',
        filesChangedSinceThisRevert:
          'Files changed since this revert. Undoing it overwrites those later changes in the files below.',
        theseFilesWillBeRestored: 'These files will be restored. Staged changes and the conversation are kept.',
        revertUndone: 'Revert undone',
        filesReverted: 'Files reverted',
        someNewFilesWereLeft: 'Some new files were left in place',
        gitIgnoredSoTheyMay: (join: unknown) => `Git-ignored, so they may predate this turn: ${join}`,
        couldnTRestoreFiles: (value: unknown) => `Couldn't restore files: ${value}`,
        stopTheRunningTurnBefore: 'Stop the running turn before restoring files',
        restoreTheRecoveryCheckpoint: 'Restore the recovery checkpoint',
        previewTheFilesThatWill: 'Preview the files that will be restored',
        openInDiffViewer: 'Open in diff viewer',
        openInDiffViewer2: (path: unknown) => `Open ${path} in diff viewer`,
        openFile: 'Open file',
        open: (path: unknown) => `Open ${path}`,
        addedRemoved: (path: unknown, status: unknown, addedLines: unknown, removedLines: unknown) =>
          `${path}, ${status}, ${addedLines} added, ${removedLines} removed`,
        addedRemoved2: (path: unknown, addedLines: unknown, removedLines: unknown) =>
          `${path}, ${addedLines} added, ${removedLines} removed`,
        fileNotFound: (path: unknown) => `File not found: ${path}`,
        couldnTOpenDiff: (value: unknown) => `Couldn't open diff: ${value}`,
        onlyBinaryFilesChangedNo: 'Only binary files changed; no diff to show',
        turnFileChanges: 'Turn file changes',
        reverted: ', reverted',
        changedAddedRemoved: (
          files: unknown,
          value: unknown,
          addedLines: unknown,
          removedLines: unknown,
          value2: unknown,
        ) => `${files} ${value} changed, ${addedLines} added, ${removedLines} removed${value2}`,
        changed: ' changed ·',
        collapseAllFolders: 'Collapse all folders',
        expandAllFolders: 'Expand all folders',
        openThisTurnSChanges: "Open this turn's changes in the diff viewer",
        openDiff: 'Open diff',
        filesChangedByThisTurn: 'Files changed by this turn',
        loadingTurnChanges: 'Loading turn changes',
        retry: 'Retry',
        binaryFileChangedNoText: 'Binary file changed; no text preview is available.',
      },
      // src/renderer/src/components/panels/agentChat/chatActivity.ts
      chatActivity: {
        attachedPicture: 'Attached picture',
      },
      // src/renderer/src/components/panels/agentChat/chatExport.ts
      chatExport: {
        copyChat: 'Copy chat',
        copyChatAsMarkdown: 'Copy chat as Markdown',
        pDF: 'PDF…',
        wordDocument: 'Word document…',
        markdown: 'Markdown…',
        theChatCouldNotBe: 'The chat could not be exported.',
        couldNotCopyTheChat: 'Could not copy the chat',
        couldNotExportTheChat: 'Could not export the chat',
        chatCopied: 'Chat copied',
        chatExported: 'Chat exported',
      },
      // src/renderer/src/components/panels/agentChat/chatQuotes.tsx
      chatQuotes: {
        quote: (n: unknown, label: unknown) => `Quote ${n}: ${label}`,
        editComment: 'Edit comment',
        editCommentOnQuote: (n: unknown) => `Edit comment on quote ${n}`,
        quote2: (n: unknown) => `Quote ${n}`,
        goToSource: 'Go to source',
        commentOnQuote: (n: unknown) => `Comment on quote ${n}`,
        addAnOptionalComment: 'Add an optional comment…',
        save: 'Save',
      },
      // src/renderer/src/components/panels/agentChat/chatStates.tsx
      chatStates: {
        theWorktreeCouldnTBe: 'The worktree couldn’t be made',
        nothingWasSentYourMessage: ' Nothing was sent; your message is still below.',
        retry: 'Retry',
        startInTheProject: 'Start in the project',
        useAnotherModel: 'Use another model',
      },
      // src/renderer/src/components/panels/agentChat/chatSubagents.tsx
      chatSubagents: {
        waitingOnYou: 'Waiting on you',
        working: 'Working',
        // A sub-agent its parent resumed: one row, saying which task it is on.
        round: (round: number) => `Round ${round}`,
      },
      // src/renderer/src/components/panels/agentChat/ChatViewErrorBoundary.tsx
      chatViewErrorBoundary: {
        thisChatCouldnTLoad: "This chat couldn't load.",
        thisChatHitAProblem: 'This chat hit a problem and stopped.',
        reloadTheChatOrThe: 'Reload the chat, or the window if it keeps failing. Your conversation is kept.',
        reloadTheChatToTry: 'Reload the chat to try again. Your conversation is kept.',
        reloadChat: 'Reload chat',
        reloadWindow: 'Reload window',
      },
      // src/renderer/src/components/panels/agentChat/commandOutputRow.tsx
      commandOutputRow: {
        copyOutput: 'Copy output',
      },
      // src/renderer/src/components/panels/agentChat/composerContextPicker.tsx
      composerContextPicker: {
        mentionAWorkspaceFile: 'Mention a workspace file',
        remove: (name: unknown) => `Remove ${name}`,
        openSkill: 'Open skill',
        attachedContext: 'Attached context',
        remove2: (path: unknown) => `Remove ${path}`,
      },
      // src/renderer/src/components/panels/agentChat/composerControls.tsx
      composerControls: {
        messageActions: 'Message actions',
        cut: 'Cut',
        copy: 'Copy',
        paste: 'Paste',
      },
      // src/renderer/src/components/panels/agentChat/ComposerDropOverlay.tsx
      composerDropOverlay: {
        dropToAttach: 'Drop to attach',
      },
      // src/renderer/src/components/panels/agentChat/ComposerFileChip.tsx
      composerFileChip: {
        couldNotShow: (attachedFileName: unknown) => `Could not show ${attachedFileName}`,
        couldNotOpen: (attachedFileName: unknown) => `Could not open ${attachedFileName}`,
        folder: 'Folder',
        open: (name: unknown) => `Open ${name}`,
        remove: (name: unknown) => `Remove ${name}`,
        open2: 'Open',
        remove2: 'Remove',
      },
      // src/renderer/src/components/panels/agentChat/composerQueue.ts
      composerQueue: {
        sending: 'Sending',
        queueMessage: 'Queue message',
        sendMessage: 'Send message',
      },
      // src/renderer/src/components/panels/agentChat/composerTray.tsx
      composerTray: {
        dismiss: 'Dismiss',
        activeNotices: 'Active warnings and errors',
        switchNotice: (current: number, total: number) => `Switch warning (${current} of ${total})`,
        minimise: 'Minimise to one line',
        show: 'Show',
        thingsNeedYou: (count: number) => `${count} things need you:`,
      },
      // src/renderer/src/components/panels/agentChat/ContextBreakdown.tsx
      contextBreakdown: {
        theBreakdownCouldNotBe: 'The breakdown could not be read.',
        whatFillsTheWindow: (barLabel: unknown) => `Context breakdown: ${barLabel}`,
        byCategory: 'By category',
        loadedOnlyWhenUsed: 'Loaded only when used: ',
        contextWindow: 'Context window',
        readAgain: 'Read again',
        used: (percent: unknown) => `${percent}% used`,
        showWhatFillsIt: (label: unknown) => `${label} — view context breakdown`,
        reportsHowFull: (agentName: unknown) =>
          `${agentName} reports how full the context window is, not what is in it.`,
        readingContext: 'Reading context usage…',
      },
      // src/renderer/src/components/panels/agentChat/ContextWindowNotice.tsx
      contextWindowNotice: {
        compact: 'Compact',
        notNow: 'Not now',
        context: 'Context ',
        full: '% full · ',
      },
      // src/renderer/src/components/panels/agentChat/ConversationCodeBlock.tsx
      conversationCodeBlock: {
        copiedTheCommandInstead: 'Copied the command instead',
        thisShellWouldRunA: 'This shell would run a multi-line paste line by line. Paste it yourself.',
      },
      // src/renderer/src/components/panels/agentChat/conversationDiagram.tsx
      conversationDiagram: {
        retry: 'Retry',
      },
      // src/renderer/src/components/panels/agentChat/ConversationImage.tsx
      conversationImage: {
        couldNotOpenThatImage: 'Could not open that image',
        open: (name: unknown) => `Open ${name}`,
      },
      // src/renderer/src/components/panels/agentChat/conversationLinks.tsx
      conversationLinks: {
        open: (token: unknown) => `Open ${token}`,
      },
      // src/renderer/src/components/panels/agentChat/conversationReplayView.tsx
      conversationReplayView: {
        replayOf: (title: unknown) => `Replay of ${title}`,
        readingTheWholeConversation: 'Reading the whole conversation…',
        theConversationCouldNotBe: 'The conversation could not be read.',
        leaveReplay: 'Leave replay',
        leaveReplayEsc: 'Leave replay (Esc)',
        nothingToReplay: 'Nothing to replay',
        thisChatHasNoMessages: 'This chat has no messages yet.',
        messageOf: (promptIndex: unknown, promptCount: unknown) => `Message ${promptIndex} of ${promptCount}`,
        messagesInTheReplay: 'Messages in the replay',
        replaySpeed: 'Replay speed',
        donTStopAtMessages: 'Don’t stop at messages',
        pauseSpace: 'Pause (Space)',
        theReplayHasEnded: 'The replay has ended',
        playToTheNextMessage: 'Play to the next message (Space)',
        pauseReplay: 'Pause replay',
        playReplay: 'Play replay',
        conversationReplayed: (title: unknown) => `${title} conversation, replayed`,
        showEarlierMessages: 'Show earlier messages',
        endOfTheConversation: 'End of the conversation',
        fromTheStart: 'From the start',
      },
      // src/renderer/src/components/panels/agentChat/conversationVisual.tsx
      conversationVisual: {
        retry: 'Retry',
      },
      // src/renderer/src/components/panels/agentChat/createPullRequest.tsx
      createPullRequest: {
        dismissThisNote: 'Dismiss this note',
        dismissThisCreatePRFailure: 'Dismiss this Create PR failure',
        dismiss: 'Dismiss',
        createAFromThisBranch: (noun: unknown) => `Create a ${noun} from this branch`,
        createA: (noun: unknown) => `Create a ${noun}`,
        writingTitleAndDescriptionFrom: 'Writing title and description from commits…',
        title: 'Title',
        description: 'Description',
        cancel: 'Cancel',
        create: 'Create',
      },
      // src/renderer/src/components/panels/agentChat/diagramViewer.tsx
      diagramViewer: {
        openDiagram: 'Open diagram',
        diagram: 'Diagram',
        zoom: 'Zoom',
        zoomOut: 'Zoom out (-)',
        zoomOut2: 'Zoom out',
        fitToWindow0: 'Fit to window (0)',
        zoomFitToWindow: (diagramZoomLabel: unknown) => `Zoom ${diagramZoomLabel}, fit to window`,
        zoomIn: 'Zoom in (+)',
        zoomIn2: 'Zoom in',
      },
      // src/renderer/src/components/panels/agentChat/editFromHere.tsx
      editFromHere: {
        editFromHere: 'Edit from here?',
        editFromHere2: 'Edit from here',
        chatRewoundButFilesWeren: (restoreError: unknown) =>
          `Chat rewound, but files weren't restored: ${restoreError}`,
        couldnTEditFromHere: (value: unknown) => `Couldn't edit from here: ${value}`,
        stopTheRunningTurnTo: 'Stop the running turn to edit',
        goBackToBeforeThis: 'Go back to before this message and edit it',
        thisMessageAndEverythingAfter:
          'This message and everything after it are removed, and the agent forgets them. The message returns to the composer to edit.',
        n1File: '1 file',
        files: (length: unknown) => `${length} files`,
        alsoRestoreToBeforeThis: (value: unknown) => `Also restore ${value} to before this message`,
      },
      // src/renderer/src/components/panels/agentChat/followUpDispatch.ts
      followUpDispatch: {
        clickOrTo: (value: unknown, clickModifier: unknown, shortcutLabel: unknown, value2: unknown) =>
          `${value}; ${clickModifier}-click or ${shortcutLabel} to ${value2}`,
        clickToReleaseTo: (clickModifier: unknown, value: unknown, value2: unknown) =>
          `${clickModifier}-click to ${value}; release to ${value2}`,
      },
      // src/renderer/src/components/panels/agentChat/forkFromHere.tsx
      forkFromHere: {
        forkWithThisMessageReady: 'Fork with this message ready to send',
        forkTheChatUpTo: 'Fork the chat up to this reply',
        couldnTFork: (value: unknown) => `Couldn't fork: ${value}`,
        stopTheRunningTurnTo: 'Stop the running turn to fork',
        forkedIntoBothShareThe: (name: unknown) => `Forked into ${name}. Both share the same files.`,
        forkedIntoOn: (name: unknown, machineName: unknown) => `Forked into ${name} on ${machineName}`,
        findItUnderInThe: (machineName: unknown) => `Find it under ${machineName} in the sidebar`,
        forkedIntoOnBothShare: (name: unknown, machineName: unknown) =>
          `Forked into ${name} on ${machineName}. Both share the same files.`,
      },
      // src/renderer/src/components/panels/agentChat/LaneChatView.tsx
      laneChatView: {
        readingTheChat: 'Reading the chat…',
        couldnTReadThisChat: "Couldn't read this chat.",
        conversation: (name: unknown) => `${name} conversation`,
        theAnswerDidNotGo: 'Could not send your response. Try again.',
        itDidNotReachThe: 'Could not deliver your message to the agent.',
        sentViaTheMainChat: 'Sent to the main chat. The subagent will see it on its next step.',
        theMessageDidNotGo: 'Could not send your message. Try again.',
        message: (name: unknown) => `Message ${name}`,
        sendAMessageTo: (name: unknown) => `Send a message to ${name}`,
        send: 'Send',
        subagentChatGone: "This subagent's chat is no longer available.",
        subagentNotInChat: 'This subagent is no longer in its chat.',
        loadingEarlierTurns: 'Loading earlier turns…',
        loadEarlierTurnsToFind: 'Load earlier turns to find this subagent',
        mainChatCouldNotStart: 'Could not start the main chat.',
      },
      // src/renderer/src/components/panels/agentChat/messageCopyMenu.tsx
      messageCopyMenu: {
        copyAsMarkdown: 'Copy as Markdown',
      },
      // src/renderer/src/components/panels/agentChat/pairedChat.ts
      pairedChat: {
        signInToOn: (serverId: unknown, machineName: unknown) => `Sign in to ${serverId} on ${machineName}.`,
      },
      // src/renderer/src/components/panels/agentChat/pendingDock.tsx
      pendingDock: {
        pendingRequests: 'Pending requests',
        previousRequest: 'Previous request',
        nextRequest: 'Next request',
        permissionRequest: 'Permission request',
        deny: 'Deny',
        allowOnce: 'Allow once',
        moreWaysToAllow: 'More ways to allow',
        rememberPermission: 'Remember permission',
        requestedBySubagent: 'Requested by subagent ',
        touchesAPathOutsideThis: 'Touches a path outside this workspace.',
        copyCommand: 'Copy command',
        planApproval: 'Plan approval',
        keepPlanning: 'Keep planning',
        approvePlan: 'Approve plan',
        copyPlan: 'Copy plan',
        questionFromTheAgent: 'Question from the agent',
        dismiss: 'Dismiss',
        recommended: 'Recommended',
        somethingElse: 'Something else',
        typeYourOwnAnswer: 'Type your own answer',
        yourAnswer: 'Your answer…',
        otherAnswerFor: (plainInlineText: unknown) => `Other answer for: ${plainInlineText}`,
      },
      // src/renderer/src/components/panels/agentChat/pendingFirstMessage.tsx
      pendingFirstMessage: {
        worktreeOn: (branch: unknown) => `Worktree on ${branch}`,
        worktree: 'Worktree',
        dependencies: (command: unknown) => `Dependencies (${command})`,
        starting: (agentName: unknown) => `Starting ${agentName}`,
      },
      // src/renderer/src/components/panels/agentChat/planCard.tsx
      planCard: {
        couldnTOpenThePlan: 'Couldn’t open the plan',
        openPlan: 'Open plan',
        plan: 'Plan',
        copyPlan: 'Copy plan',
      },
      pluginOffer: {
        // src/renderer/src/components/panels/agentChat/pluginOffer/PluginInstallDialog.tsx
        pluginInstallDialog: {
          installed: (name: unknown) => `${name} installed`,
          install: (name: unknown) => `Install ${name}?`,
          from: (name: unknown) => `From ${name}`,
          couldNotBeRead: (name: unknown) => `${name} could not be read.`,
          reading: 'Reading ',
          connectsTo: 'Connects to',
          servers: 'Servers',
          skills: 'Skills',
          hasNoSkillsOrServers: ' has no skills or MCP servers to install here. Open it in Extensions.',
          itWasNotInstalled: 'Could not install this plugin.',
          cancel: 'Cancel',
        },
        // src/renderer/src/components/panels/agentChat/pluginOffer/PluginOfferCard.tsx
        pluginOfferCard: {
          noLongerIn: (name: unknown) => `No longer in ${name}`,
          couldNotSignInTo: (name: unknown) => `Could not sign in to ${name}`,
          install: (name: unknown) => `Install ${name}`,
          install2: 'Install',
          signInTo: (name: unknown) => `Sign in to ${name}`,
          signIn: 'Sign in',
          manage: (name: unknown) => `Manage ${name}`,
          manage2: 'Manage',
        },
        // src/renderer/src/components/panels/agentChat/pluginOffer/pluginOfferModel.ts
        pluginOfferModel: {
          runsOnThisComputer: 'Runs on this computer',
          connectsOverTheInternet: 'Connects over the internet',
        },
      },
      // src/renderer/src/components/panels/agentChat/fileView/FileViewCard.tsx
      fileView: {
        files: 'Files shown in this chat',
        file: (path: unknown) => `File ${path}`,
        loading: 'Opening…',
        saving: 'Saving…',
        saved: 'Saved',
        unsaved: 'Not saved yet',
        readOnly: 'Read only',
        readOnlyHere: 'This view cannot change the chat, so the file is read only here.',
        cannotSaveHere: "Files shown in a chat can't be saved from this window.",
        changedOnDisk: 'This file changed on disk since you opened it. Your edits are not saved.',
        goneOnDisk: 'This file is gone from disk. Your edits are not saved.',
        reload: 'Load the file from disk',
        keepMine: 'Save mine over it',
        couldNotSave: 'Could not save',
        couldNotOpen: 'Could not open this file',
        tryAgain: 'Try again',
      },
      // src/renderer/src/components/panels/agentChat/promptCacheNotice.tsx
      promptCacheNotice: {
        handoff: 'Handoff',
        handOffToANew: 'Hand off to a new session',
        otherWaysToMakeThe: 'Other ways to make the next message smaller',
        compact: 'Compact',
        reReadsUncached: (recacheTokens: unknown) => `Re-reads ${recacheTokens} uncached`,
        wholeConversation: 'the whole conversation',
        tokensEstimate: (count: unknown) => `~${count} tokens`,
        handoffTooltip: (tokens: unknown) =>
          `Start a fresh session instead of re-sending ${tokens} uncached. The conversation's text (your messages and the agent's replies, without tool calls) is saved to a file the new session reads; if it's too long, the oldest messages are left out. Your history here stays, above a divider.`,
      },
      // src/renderer/src/components/panels/agentChat/promptStashPicker.tsx
      promptStashPicker: {
        anImageDidNotCome: 'Could not restore an attached image',
        someImagesDidNotCome: 'Could not restore some attached images',
        theyWereNoLongerOn: 'The original files are no longer on this device.',
        promptStashed: 'Prompt stashed',
        couldnTSaveOnThis: "Couldn't save on this device. Kept until the app closes.",
        inAnEmptyBoxBrings: (stashLabel: unknown) => `${stashLabel} in an empty box brings it back.`,
        undo: 'Undo',
        stashedPrompts: 'Stashed prompts',
        nothingStashed: 'No stashed prompts. Press ',
        withSomethingTypedSetsIt: ' while drafting to save a prompt here.',
        pressToDelete: (keys: string) => `Press ${keys} to delete the highlighted prompt.`,
      },
      // src/renderer/src/components/panels/agentChat/pullRequestHost.ts
      pullRequestHost: {
        itWasNotRecorded: 'Could not link the pull request to this chat.',
      },
      // src/renderer/src/components/panels/agentChat/queuedTurnBubble.tsx
      queuedTurnBubble: {
        queuedMessage: 'Queued message',
        edit: 'Edit',
      },
      // src/renderer/src/components/panels/agentChat/quoteHighlights.tsx
      quoteHighlights: {
        quote: (n: unknown) => `Quote ${n}`,
        editComment: 'Edit comment',
        removeQuote: 'Remove quote',
      },
      // src/renderer/src/components/panels/agentChat/quoteSelection.tsx
      quoteSelection: {
        selectionTooLongToQuote: 'Selection too long to quote',
        limitIsCharactersThisIs: (toLocaleString: unknown, toLocaleString2: unknown) =>
          `Limit is ${toLocaleString} characters; this is ${toLocaleString2}.`,
        selection: 'Selection',
        quoteInReply: (shortcut: unknown) => `Quote in reply (${shortcut})`,
        quoteInReply2: 'Quote in reply',
        quote: 'Quote',
      },
      // src/renderer/src/components/panels/agentChat/listedChat.ts
      listedChat: {
        updateStudioOnToDrive: (machineName: unknown) => `Update BuildDog on ${machineName} to drive its chats.`,
        connectingTo: (machineName: unknown) => `Connecting to ${machineName}.`,
        isnTAnsweringShowingWhat: (machineName: unknown) =>
          `${machineName} isn't responding. Showing the last synced messages.`,
        viewOnlyThisPairingCan: (machineName: unknown) =>
          `View only: this pairing can't send messages to chats on ${machineName}.`,
        pairingReadOnlySubagent: (machineName: unknown) =>
          `This pairing lets you read this chat on ${machineName}, but not send messages.`,
      },
      // src/renderer/src/components/panels/agentChat/requestedTurnRow.ts
      requestedTurnRow: {
        waitingFor: (waitingOn: unknown) => `Waiting for ${waitingOn}…`,
      },
      // src/renderer/src/components/panels/agentChat/resumeInTerminal.ts
      resumeInTerminal: {
        couldnTRestoreThisChat: 'Couldn’t restore this chat’s worktree.',
        theChatCouldNotBe: 'The chat could not be continued in a terminal.',
        couldNotContinueInA: 'Could not continue in a terminal',
      },
      // src/renderer/src/components/panels/agentChat/scheduledMessages.tsx
      scheduledMessages: {
        scheduledMessage: 'Scheduled message',
        takeItBackIntoThe: 'Move back to composer',
        edit: 'Edit',
        delete: 'Delete',
        sentBy: (toLocaleString: unknown, machineName: unknown) => `${toLocaleString}, sent by ${machineName}`,
        sending: 'Sending…',
        couldNotSend: (reason: unknown) => `Couldn't send: ${reason}.`,
        chatCouldNotAccept: "the chat couldn't accept the message",
        sendsWhenTurnEnds: 'Sends when this turn ends',
        sendsWhenLimitResets: (when: unknown) => `Sends when the limit resets, ${when}`,
        sendsAt: (when: unknown) => `Sends ${when}`,
      },
      // src/renderer/src/components/panels/agentChat/sideQuestion.tsx
      sideQuestion: {
        newChatFromTheLatest: 'New chat from the latest reply, with this question',
        sideQuestion: 'Side question',
        sideQuestionAbout: (chatName: unknown) => `Side question about ${chatName}`,
        closeSideQuestion: 'Close side question',
        answerTooLongToKeep: 'Response truncated; showing the beginning.',
        answering: 'Answering',
        answering2: 'Answering…',
        askAFollowUp: 'Ask a follow-up',
        askASideQuestion: 'Ask a side question',
        ask: 'Ask',
        sideQuestionsArenTAvailable: "Side questions aren't available here right now.",
        askAboutThisChat:
          'Ask about this chat. The agent answers from the conversation so far without stopping its work, and the question stays out of its conversation.',
        askAboutThisChatNotKept:
          'Ask about this chat. The agent answers from the conversation so far without stopping its work. The machine this chat runs on does not keep side questions, so they are gone once you close this.',
        sideQuestion2: (question: unknown) => `Side question: ${question}`,
      },
      // src/renderer/src/components/panels/agentChat/slashCommandMenu.tsx
      slashCommandMenu: {
        couldnTList: 'Couldn’t list ',
        loadingCommands: 'Loading commands…',
        noCommandMatches: 'No command matches “/',
        sendsItAsTyped: '”. ⏎ sends it as typed.',
        reportedNoCommands: ' reported no commands',
        commands: 'Commands',
        forStudioSkills: 'Type $ to pick a BuildDog skill.',
      },
      // src/renderer/src/components/panels/agentChat/storedAttachments.tsx
      storedAttachments: {
        isNoLongerAvailable: (label: unknown) => `${label} is no longer available`,
        isOnTheOtherMachine: (label: unknown) => `${label} is on the other machine`,
        notAvailable: (label: unknown) => `${label}, not available`,
      },
      // src/renderer/src/components/panels/agentChat/studioChat.ts
      studioChat: {
        thisStudioCanTOpen: "This copy of BuildDog can't open a terminal to resume in.",
        forkedButCouldnTFind: "Forked, but couldn't find it. Reload the window.",
      },
      // src/renderer/src/components/panels/agentChat/SubagentChatHost.tsx
      subagentChatHost: {
        oneMoreStep: 'One more step',
        moreSteps: (length: unknown) => `${length} more steps`,
        backUp: (value: unknown) => `${value} back up`,
        backUpToTheChat: 'Back up to the chat',
        thisSubagent: 'This subagent',
        itEndedWithAnError: (name: unknown) => `${name} ended with an error`,
        askParentToResume: (parent: unknown) => `Ask ${parent} to resume it, or start it again from there.`,
        resumeFromParent: 'Ask the chat that started it to resume it, or start it again from there.',
        openParent: (parent: unknown) => `Open ${parent}`,
        toReachThisSubagentSpeak: 'To message this subagent, use ',
        goBack: 'Go back',
      },
      // src/renderer/src/components/panels/agentChat/subagentRequests.tsx
      subagentRequests: {
        isAsking: ' is asking',
        theAnswerDidNotGo: 'Could not send your response. Try again.',
      },
      // src/renderer/src/components/panels/agentChat/subagentResult.tsx
      subagentResult: {
        error: 'Error',
        report: 'Report',
        loadingTheFullReport: 'Loading the full report',
        retry: 'Retry',
        showFullReport: 'Show full report',
      },
      // src/renderer/src/components/panels/agentChat/subagentStartRow.tsx
      subagentStartRow: {
        openIt: (words: unknown) => `${words}. Open it`,
      },
      // src/renderer/src/components/panels/agentChat/subagentStatus.tsx
      subagentStatus: {
        now: 'Now: ',
        working: 'Working',
      },
      // src/renderer/src/components/panels/agentChat/TimelineMinimap.tsx
      timelineMinimap: {
        sideQuestion: 'Side question',
        conversationTurns: 'Conversation turns',
        previousTurn: 'Previous turn',
        nextTurn: 'Next turn',
      },
      // src/renderer/src/components/panels/agentChat/timelineRows.tsx
      timelineRows: {
        handoff: 'Handoff',
        copyMessage: 'Copy message',
        youSaid: 'You said',
        attachedContext: 'Attached context',
        skill: (skill: unknown) => `Skill: ${skill}`,
        attachedFile: (path: unknown) => `Attached file: ${path}`,
        folder: (path: unknown) => `Folder: ${path}`,
        attachedFiles: 'Attached files',
        copyReply: 'Copy reply',
        interrupted: 'Interrupted',
        failed2: (summary: unknown, failed: unknown) => `${summary}, ${failed} failed`,
        agents: 'Agents',
        openIt: (subagentLaneLabel: unknown, value: unknown) => `${subagentLaneLabel}: ${value}. Open it`,
        working: 'Working',
        openThisSubagent: 'Open this subagent',
        open: (subagentLaneLabel: unknown) => `Open ${subagentLaneLabel}`,
        show: 'Show ',
        signInFailedOrExpired: 'Sign-in failed or expired. Run',
        inATerminalThenRetry: 'in a terminal, then retry. ',
        turnFailed: 'Turn failed',
        messageIsKept: 'Your message is kept; retrying resumes the same conversation.',
        updateInSettings: 'Update',
        installInSettings: 'Install',
        openAgentSettings: 'Open Settings',
        compact: 'Compact',
        openTheFile: 'Open the file',
        openPrivacySettings: 'Open Privacy settings',
        signIn: 'Sign in',
        retry: 'Retry',
        copyErrorDetails: 'Copy error details',
        denied: 'Denied',
        dismissedWithoutAnswering: 'Dismissed without answering',
        cancelledWithTheTurn: 'Cancelled with the turn',
        hideWhatItIsDoing: 'Hide what it is doing',
        showWhatItIsDoing: 'Show what it is doing',
        seeSubagents: 'See subagents',
        stoppingThisAgent: 'Stopping this agent…',
        stopThisAgent: 'Stop this agent',
        stoppingThisAgent2: 'Stopping this agent',
      },
      toolRows: {
        // src/renderer/src/components/panels/agentChat/toolRows/ToolRow.tsx
        toolRow: {
          copyOutput: 'Copy output',
          copyCommand: 'Copy command',
          codexDidNotReturnA: 'Codex did not return a picture to show.',
          task: 'Task',
          inProgress: ' (in progress)',
          onTheMachineThatRan: ', on the machine that ran it.',
          thisImageIsOnAnother: 'This image is on another machine.',
          thisImageIsNoLonger: 'This image is no longer available to preview.',
          loadingImage: 'Loading image',
          open: (label: unknown) => `Open ${label}`,
          couldNotOpenThatImage: 'Could not open that image',
          outputTooLongShowingThe: 'Output too long; showing the beginning and end.',
          loadingToolOutput: 'Loading tool output',
          retry: 'Retry',
          showFullOutput: 'Show full output',
        },
        // src/renderer/src/components/panels/agentChat/toolRows/KnowledgeRows.tsx, and the phone's
        // mobile/src/features/conversations/KnowledgeStepRows.tsx
        knowledgeRow: {
          read: (count: number) => `Read ${count} ${count === 1 ? 'file' : 'files'} from the knowledge base`,
          reading: (count: number) => `Reading ${count} ${count === 1 ? 'file' : 'files'} from the knowledge base`,
          searched: (question: string) =>
            question ? `Searched the knowledge base for “${question}”` : 'Searched the knowledge base',
          searching: (question: string) =>
            question ? `Searching the knowledge base for “${question}”` : 'Searching the knowledge base',
          sources: (count: number) => `${count} ${count === 1 ? 'source' : 'sources'}`,
          running: 'running',
        },
      },
      // src/renderer/src/components/panels/agentChat/turnMeta.tsx
      turnMeta: {
        openFile: 'Open file',
        new: 'New',
        newSinceYouLastLooked: 'New since you last looked',
      },
      // src/renderer/src/components/panels/agentChat/usageLimitResume.tsx
      usageLimitResume: {
        retry: 'Retry',
        dismiss: 'Dismiss',
        cancel: 'Cancel',
        resumeAtReset: 'Resume at reset',
        alwaysResumeAtReset: 'Always resume at reset',
        sessionLimit: 'session limit',
        weeklyLimit: 'weekly limit',
        usageLimit: 'usage limit',
        limitUsedUp: (provider: unknown, limit: unknown) => `${provider}'s ${limit} is used up.`,
        resumesAt: (head: unknown, clock: unknown, resetIn: unknown) => `${head} Resumes at ${clock} (in ${resetIn}).`,
        resetsAt: (head: unknown, clock: unknown, resetIn: unknown) => `${head} It resets at ${clock} (in ${resetIn}).`,
        noResetTime: (head: unknown) => `${head} No reset time was provided.`,
        couldNotResume: (reason: unknown) => `Couldn't resume: ${reason}.`,
        chatCouldNotResume: "the chat couldn't accept the resume",
      },
      // src/renderer/src/components/panels/agentChat/studioConnectionNotice.tsx
      studioConnectionNotice: {
        reconnecting: 'Reconnecting to BuildDog…',
        lostConnection: 'Lost connection to BuildDog. It will reconnect the next time you use this chat.',
        couldNotReach: "Can't reach BuildDog. It will reconnect the next time you use this chat.",
      },
      // src/renderer/src/components/panels/agentChat/usageLimits.tsx
      usageLimits: {
        aheadOfPaceAtThis: 'Ahead of pace: at this rate it runs out first',
        noUsageLimitsYetThey: 'No usage limits yet. They appear after a Claude or Codex subscription turn.',
        usageLimits: 'Usage limits',
      },
      // src/renderer/src/components/panels/agentChat/useChatQuotes.tsx
      useChatQuotes: {
        selectionTooLongToQuote: 'Selection too long to quote',
        selectAShorterPassage: 'Select a shorter passage.',
        noRoomLeftInThe: 'No room left in the message. Shorten it or select less.',
        replyNotFound: 'Reply not found',
        theQuotedReplyIsNo: 'The quoted reply is no longer in this chat.',
      },
      // src/renderer/src/components/panels/agentChat/useConversationCommands.ts
      useConversationCommands: {
        chooseTheModelEffortAnd: 'Choose the model, effort and permissions',
        stepToTheNextReasoning: 'Step to the next reasoning effort',
        continueThisConversationInA: 'Continue this conversation in a terminal',
        askASideQuestionOutside: 'Ask a side question outside the main chat',
      },
      // src/renderer/src/components/panels/agentChat/worktreeInstallRow.tsx
      worktreeInstallRow: {
        installingThisWorktreeSDependencies: 'Installing worktree dependencies (',
        theAgentStartsOnThem: '). Your message will send automatically when finished.',
      },
    },
    // src/renderer/src/components/panels/AgentChatView.tsx
    agentChatView: {
      noLongerListsThisSubagent: (machineName: unknown) => `${machineName} no longer lists this subagent.`,
      signInDidNotOpen: (reason: unknown) => `The sign-in did not open. ${String(reason).trim()}`,
      systemSettingsDidNotOpen: 'System Settings did not open',
      thisAgentHasNoConversation: 'This agent has no conversation provider selected.',
      waitingForMachineToList: (machineName: unknown) => `Waiting for ${machineName} to list this chat…`,
      showingLastKnownConversation: (machineName: unknown, savedAt: unknown) =>
        `${machineName} is not connected. Showing the conversation as of ${savedAt}.`,
      connectingShowingLastKnown: (machineName: unknown, savedAt: unknown) =>
        `Connecting to ${machineName}. Showing the conversation as of ${savedAt}.`,
      turnedAwayShowingLastKnown: (machineName: unknown, savedAt: unknown) =>
        `${machineName} rejected this device. Showing the conversation as of ${savedAt}.`,
      reconnect: 'Reconnect',
      readOnlyUntilConnected: (machineName: unknown) => `Read only until ${machineName} is connected.`,
      providerCheckFailed: 'Provider check failed.',
      turnFailed: (label: unknown) => `${label} turn failed`,
      couldNotStart: (label: unknown) => `${label} could not start`,
      couldNotStartTheConversation: 'Could not start the conversation.',
      couldNotSendTheMessage: 'Could not send the message.',
      yourLastMessageMayNot: 'Your last message may not have been sent',
      itSBackInThe: (lostPictures: unknown) => `It's back in the composer. Send it again.${lostPictures}`,
      theMessageDidNotReach: 'Could not deliver your message to the agent. Try again.',
      queuedMessageKeptHere: (serverName: unknown) =>
        `${serverName} did not hold a queued message; it waits in this window`,
      theSideQuestionWasCalled: 'Side question canceled.',
      theChatCouldNotBe: 'The chat could not be started to answer it.',
      theChatSSessionEnded: 'The chat’s session ended. Ask again to start it.',
      thisChatCannotBeRestarted: 'This chat cannot be restarted from here',
      thisWindowMayReadThis: 'This window can read this chat but not send to it.',
      updateStudioOnToRestart: (label: unknown) => `Update BuildDog on ${label} to restart its chats.`,
      itsServerDoesnTSupport: "Its server doesn't support restarts.",
      theAgentIsStillWorking: 'The agent is still working',
      stopItFirstThenRestart: 'Stop it first, then restart the session.',
      theSessionWasNotRestarted: 'The session was not restarted',
      noAgentSessionToRestart: 'No agent session to restart',
      agentSessionRestarted: 'Agent session restarted',
      isnTRunningSendA: (assistantName: unknown) =>
        `${assistantName} isn't running. Send a message to view context usage.`,
      theCLI: 'The CLI',
      theChatWasNotHanded: 'The chat was not handed off',
      allowAndSwitchTo: (value: unknown) => `Allow and switch to ${value}`,
      itDidNotAnswer: "The remote machine didn't respond. Try again.",
      itDoesNotScheduleMessages: 'it does not schedule messages',
      itDidNotAnswer2: 'no response from remote machine',
      findInChat: 'Find in chat',
      conversation: (label: unknown) => `${label} conversation`,
      noMessagesYet: 'No messages yet',
      onItsWayToSends: (machineName: unknown) => `On its way to ${machineName}; sends after this turn`,
      takeItBackIntoThe: "Move back to composer (attachments won't be kept)",
      couldnTSendIt: (machineName: unknown) => `${machineName} couldn't send it`,
      sendsItAfterThisTurn: (machineName: unknown) => `${machineName} sends it after this turn`,
      partOfThisChatWas: "Part of this chat was too long to send, so it's cut short.",
      retry: 'Retry',
      message: (label: unknown) => `Message ${label}`,
      schedule: 'Schedule',
      stopping: 'Stopping',
      stopResponding: 'Stop responding',
      subagentGone: 'This subagent is no longer available.',
      couldNotRestoreAttachments: (left: unknown, machineName: unknown) =>
        `Couldn't restore ${left} from ${machineName}. Attach them again to send.`,
      theOtherMachine: 'the other machine',
      couldNotRemoveQueuedMessage: "Couldn't remove the queued message.",
    },
    // src/renderer/src/components/panels/AgentPanel.tsx
    agentPanel: {
      findASkillOrPlugin: 'Find a skill or plugin — Shift Shift',
      findASkillOrPlugin2: 'Find a skill or plugin for this agent',
      suspendAgentToFreeMemory: 'Suspend agent to free memory',
      unlockAllowAutoPause: 'Unlock — allow auto-pause',
      lockNeverAutoPause: 'Lock — never auto-pause',
      unlockTerminalAllowAutomaticPausing: 'Unlock terminal — allow automatic pausing',
      lockTerminalNeverPauseAutomatically: 'Lock terminal — never pause automatically',
      openBacklogItem: (title: unknown) => `Open Backlog item: ${title}`,
      agentCLI: 'Agent CLI "',
      isnTInstalled: '" isn\'t installed.',
      resumePausedAgentClickOr: 'Resume paused agent — click or type to resume',
      paused: 'Paused',
      clickOrTypeToResume: 'click or type to resume',
    },
    // src/renderer/src/components/panels/BacklogCreateDialog.tsx
    backlogCreateDialog: {
      newBacklogItem: 'New backlog item',
      title: 'Title',
      eGRealtimePresenceIndicators: 'e.g. Realtime presence indicators',
      description: 'Description',
      whatOutcomeDoesThisEnable: 'What outcome does this enable, or what is broken?',
      size: 'Size',
      itemSize: 'Item size',
      priority: 'Priority',
      itemPriority: 'Item priority',
      couldnTCreateTheItem: 'Couldn’t create the item: ',
      cancel: 'Cancel',
    },
    // src/renderer/src/components/panels/BacklogPanel.tsx
    backlogPanel: {
      active: 'Active',
      allItems: 'All items',
      epics: 'Epics',
      quickWins: 'Quick wins',
      strategicBets: 'Strategic bets',
      deferCandidates: 'Defer candidates',
      unestimated: 'Unestimated',
      completed: 'Completed',
      archived: 'Archived',
      best: 'Best',
      updatedAt: 'Updated at',
      createdAt: 'Created at',
      status: 'Status',
      priority: 'Priority',
      largestFirst: 'Largest first',
      smallestFirst: 'Smallest first',
      dependencyOrder: 'Dependency order',
      noEpicFirst: 'No epic first',
      none: 'None',
      byEpic: 'By epic',
      renameItem: 'Rename item',
      fileName: 'File name',
      rename: 'Rename',
      deleteItem: 'Delete item?',
      movesToTheTrash: (title: unknown) => `Moves “${title}” to the trash.`,
      delete: 'Delete',
      overrideLinkedStatus: 'Override linked status?',
      theLinkedExecution: 'the linked execution',
      linkedExecutions: (length: unknown) => `${length} linked executions`,
      settingUnlinksTheLinkedWork: (value: unknown, value2: unknown) =>
        `Setting “${value}” unlinks ${value2}. The linked work isn't deleted.`,
      unlinkAndSet: (value: unknown) => `Unlink and set ${value}`,
      unlink: (label: unknown) => `Unlink ${label}?`,
      removesTheLinkOnlyThe: "Removes the link only. The linked agent or target isn't deleted.",
      unlink2: 'Unlink',
      newEpic: 'New epic',
      epicTitle: 'Epic title',
      create: 'Create',
      refreshBacklog: 'Refresh backlog',
      backlogActions: 'Backlog actions',
      newItem: 'New item',
      newBacklogItem: 'New backlog item',
      change: 'Change',
      useDefault: 'Use default',
      backlog: 'Backlog',
      searchBacklogItems: 'Search backlog items',
      searchItems: 'Search items…',
      clearBacklogSearch: 'Clear backlog search',
      dismiss: 'Dismiss',
      couldnTBeReadAnd: ' couldn’t be read and',
      notListed: ' not listed',
      fromConcurrentEditsReAllocate: ' caused by concurrent edits — assign a new ID to one item:',
      loadingBacklog: 'Loading backlog…',
      backlogItems: 'Backlog items',
      noWorkspaceFolder: 'No workspace folder',
      openAProjectFolderTo: 'Open a project folder to use the backlog.',
      backlogFolderNotFound: 'Backlog folder not found',
      noBacklogFolder: 'No backlog folder',
      isnTThereRightNow: (root: unknown) => `${root} couldn't be found.`,
      createBacklogFolder: 'Create backlog folder',
      useTheDefault: 'Use the default',
      couldnTReadTheBacklog: 'Couldn’t read the backlog folder.',
      backlogIsEmpty: 'Backlog is empty',
      captureAnIdeaOrDrop: 'Capture an idea, or drop in a Markdown or HTML file.',
      captureFirstItem: 'Capture first item',
      selectAnItemToPreview: 'Select an item to preview.',
      backToList: 'Back to list',
      moreActions: 'More actions',
      openInEditor: 'Open in editor',
      revealInFiles: 'Reveal in Files',
      copyPath: 'Copy path',
      sendToAgent: 'Send to agent',
      setStatus: 'Set status',
      setPriority: 'Set priority',
      size: 'Size',
      setSize: 'Set size',
      risk: 'Risk',
      setRisk: 'Set risk',
      markCompleted: 'Mark completed',
      unstar: 'Unstar',
      star: 'Star',
      epicColor: 'Epic color',
      rename2: 'Rename…',
      archiveEpic: 'Archive epic',
      archive: 'Archive',
      delete2: 'Delete…',
      openEpic: (title: unknown) => `Open epic ${title}`,
      children: 'Children',
      remainingBlocked: ' remaining blocked',
      epic: 'Epic',
      moveToEpic: 'Move to epic',
      searchEpics: 'Search epics',
      searchEpicIDOrName: 'Search epic ID or name…',
      noEpicsYet: 'No epics yet.',
      newEpic2: 'New epic…',
      removeFromEpic: 'Remove from epic',
      noDescriptionBeyondTheTitle: 'No description beyond the title yet.',
    },
    // src/renderer/src/components/panels/ComposerAttachmentStrip.tsx
    composerAttachmentStrip: {
      couldNotOpenThatImage: 'Could not open that image',
      open: (label: unknown) => `Open ${label}`,
      attachedImage: 'attached image',
      remove: (value: unknown) => `Remove ${value}`,
      reading: 'Reading ',
    },
    connectorsPanel: {
      // src/renderer/src/components/panels/ConnectorsPanel/ConnectorRow.tsx
      connectorRow: {
        showDetailsFor: (name: unknown) => `Show details for ${name}`,
        get: 'Get',
        added: 'Added',
        add: (name: unknown) => `Add ${name}`,
        add2: 'Add',
        newChat: 'New chat',
      },
      // src/renderer/src/components/panels/ConnectorsPanel/connectorsFacets.ts
      connectorsFacets: {
        more: 'More',
      },
      // src/renderer/src/components/panels/ConnectorsPanel/CustomMcpServerForm.tsx
      customMcpServerForm: {
        addACustomMCP: 'Add a custom MCP',
        serverId: 'Server id',
        displayName: 'Display name',
        transport: 'Transport',
        command: 'Command',
        uRL: 'URL',
        eGNpx: 'e.g. npx',
        argsSpaceSeparated: 'Args (space separated)',
        eGYVendorServer: 'e.g. -y @vendor/server',
        requiredEnvVarsCommaSeparated: 'Required env vars (comma separated)',
        aPIKEYANOTHERVAR: 'API_KEY, ANOTHER_VAR',
        cancel: 'Cancel',
        addServer: 'Add server',
      },
      // src/renderer/src/components/panels/ConnectorsPanel/ExtensionUpdateBanner.tsx
      extensionUpdateBanner: {
        trustAndUpdate: 'Trust and update',
        cancel: 'Cancel',
      },
      // src/renderer/src/components/panels/ConnectorsPanel/extensionUpdates.ts
      extensionUpdates: {
        updateToV: (latestVersion: unknown) => `Update to v${latestVersion}`,
        updateAll: 'Update all',
      },
      // src/renderer/src/components/panels/ConnectorsPanel/InstalledExtensionsInventory.tsx
      installedExtensionsInventory: {
        couldNotListInstalledModules: 'Could not list installed extensions.',
        updateTheAppAndRestart: "This window can't update extensions.",
        thisUpdateIsnTIn: "This update isn't in the marketplace right now.",
        checking: (name: unknown) => `Checking ${name}…`,
        updating: (name: unknown) => `Updating ${name}…`,
        theUpdateCouldNotBe: 'The update could not be completed.',
        updatedToV: (name: unknown, version: unknown) => `${name} updated to v${version}.`,
        loadingInstalledExtensions: 'Loading installed extensions…',
        updateTheAppAndRestart2: "Installed extensions can't be listed in this window.",
        nothingInstalledMatches: (value: unknown) => `Nothing installed matches “${value}”.`,
        nothingInstalledYet: 'Nothing installed yet.',
        mCPServersSkillsAndPlugins: 'When you add an MCP server, skill or plugin, it will be listed here.',
        continued: (label: unknown) => `${label} (continued)`,
        installedS: (value: unknown) => `Installed ${value}s`,
        newChat: 'New chat',
        remove: 'Remove',
        remove2: (name: unknown) => `Remove ${name}`,
      },
      // src/renderer/src/components/panels/ConnectorsPanel/useConnectorSources.ts
      useConnectorSources: {
        couldnTReachTheMarketplace: 'Couldn’t reach the marketplace registry.',
        couldNotReadTheMarketplace: 'Could not read the marketplace registry.',
      },
    },
    editor: {
      // src/renderer/src/components/panels/editor/EditorDiskNotice.tsx
      editorDiskNotice: {
        changedOnDisk: 'Changed on disk',
        reload: 'Reload',
        keepMine: 'Keep mine',
        deletedOnDisk: 'Deleted on disk',
        stillOpenHereSavingWrites: 'If you save, the file is written back to disk.',
        overwrite: (fileName: unknown) => `Overwrite ${fileName}?`,
        itChangedOnDiskSince: 'It changed on disk since it was opened. Saving replaces that version with yours.',
        overwrite2: 'Overwrite',
        notSaved: 'Not saved',
        dismiss: 'Dismiss',
      },
    },
    // src/renderer/src/components/panels/EditorPanel.tsx
    editorPanel: {
      openAFileFromThe: 'Open a file from the Files pane',
      couldnTLoadThisFile: "Couldn't load this file.",
      loadingFile: 'Loading file…',
      thisFileIsNoLonger: 'This file is no longer open.',
      markdownPreviewDisabledForLarge: 'Markdown preview disabled for large files',
      editMarkdownSource: 'Edit Markdown source',
      previewMarkdown: 'Preview Markdown',
      loadingImage: 'Loading image…',
      editorActionsFor: (name: unknown) => `Editor actions for ${name}`,
      cut: 'Cut',
      copy: 'Copy',
      paste: 'Paste',
      selectAll: 'Select all',
      closeOtherEditorTabs: 'Close other editor tabs',
    },
    // src/renderer/src/components/panels/FileExplorer.tsx
    fileExplorer: {
      fileActionFailed: 'File action failed',
      newFile: 'New file',
      newFolder: 'New folder',
      fileName: 'File name',
      folderName: 'Folder name',
      create: 'Create',
      moveToTrash: 'Move to Trash?',
      movesToTheTrashYou: (targetLabel: unknown) => `Moves ${targetLabel} to the Trash.`,
      moveToTrash2: 'Move to Trash',
      thisFolderCouldNotBe: 'This folder could not be read.',
      searching: 'Searching…',
      noMatchingFiles: 'No matching files',
      filesIn: (rootName: unknown) => `Files in ${rootName}`,
      noFiles: 'No files',
      thisFolderIsEmpty: 'This folder is empty',
      agentWorking: 'Agent working',
      wasDeleted: (name: unknown) => `${name} was deleted`,
      actionsFor: (name: unknown) => `Actions for ${name}`,
      fileTreeActions: 'File tree actions',
      open: 'Open',
      openInBrowser: 'Open in browser',
      revealInFileManager: 'Reveal in file manager',
      viewGitDiff: 'View Git diff',
      markDirectoryAs: 'Mark directory as',
      unmark: 'Unmark',
      copy: 'Copy',
      paste: 'Paste',
      rename: 'Rename',
      refresh: 'Refresh',
      loadingFiles: 'Loading files…',
      searchFiles: 'Search files',
      searchFiles2: 'Search files…',
      revealActiveFile: 'Reveal active file',
      noActiveFileToReveal: 'No active file to reveal',
      refreshFiles: 'Refresh files',
      savedFolderIsMissing: 'Saved folder is missing',
      retry: 'Retry',
      relink: 'Relink',
      noFolderOpen: 'No folder open',
      openFolder: 'Open folder',
    },
    git: {
      // src/renderer/src/components/panels/git/changeRowMenu.tsx
      changeRowMenu: {
        newChangelist: 'New changelist…',
        deleteChangelist: 'Delete changelist',
        deleteChangelist2: (value: unknown) => `Delete changelist “${value}”`,
        editChangelist: 'Edit changelist…',
        setActiveChangelist: 'Set active changelist',
        active: (name: unknown) => `${name} (active)`,
        commitSelectedFiles: (selectedCount: unknown) => `Commit ${selectedCount} selected files…`,
        commitFile: 'Commit file…',
        discardChanges: (PARTIAL_ROW_REASON: unknown) => `Discard changes — ${PARTIAL_ROW_REASON}`,
        discardChangesInSelectedFiles: (selectedCount: unknown) =>
          `Discard changes in ${selectedCount} selected files…`,
        discardChanges2: 'Discard changes…',
        showDiff: 'Show diff',
        openInEditor: 'Open in editor',
        copyPathsReferences: (selectedCount: unknown) => `Copy ${selectedCount} paths / references`,
        copyPathReference: 'Copy path / reference',
        absolutePaths: 'Absolute paths',
        absolutePath: 'Absolute path',
        pathsFromRepositoryRoot: 'Paths from repository root',
        pathFromRepositoryRoot: 'Path from repository root',
        fileNames: 'File names',
        fileName: 'File name',
        delete: (PARTIAL_ROW_REASON: unknown) => `Delete — ${PARTIAL_ROW_REASON}`,
        deleteSelectedFiles: (selectedCount: unknown) => `Delete ${selectedCount} selected files…`,
        delete2: 'Delete…',
        addSelectedFilesToGit: (selectedCount: unknown) => `Add ${selectedCount} selected files to git`,
        addToGit: 'Add to git',
        createPatchFromSelectedFiles: (selectedCount: unknown) => `Create patch from ${selectedCount} selected files…`,
        createPatchFromChanges: 'Create patch from changes…',
        copyAsPatch: 'Copy as patch',
        stashAllChanges: 'Stash all changes…',
        refresh: 'Refresh',
        commit: (title: unknown) => `Commit ${title}…`,
        showDiffFor: (title: unknown) => `Show diff for ${title}`,
        stageAllIn: (title: unknown) => `Stage all in ${title}`,
        unstageAllIn: (title: unknown) => `Unstage all in ${title}`,
        discardAllIn: (title: unknown) => `Discard all in ${title}…`,
      },
      // src/renderer/src/components/panels/git/ChangelistDialog.tsx
      changelistDialog: {
        newChangelist: 'New changelist',
        editChangelist: 'Edit changelist',
        oneFileMoves: 'One file moves',
        filesMove: (fileCount: unknown) => `${fileCount} files move`,
        intoIt: (value: unknown) => `${value} into it.`,
        name: 'Name',
        featureName: 'Feature name',
        comment: 'Comment',
        whatThisSetOfChanges: 'What this set of changes is',
        makeThisTheActiveChangelist: 'Make this the active changelist',
        cancel: 'Cancel',
      },
      // src/renderer/src/components/panels/git/GitChangesList.tsx
      gitChangesList: {
        partial: ', partial: ',
        sChangesOnlyTickingStages: '’s changes only. Ticking stages just those hunks.',
        changedFiles: 'Changed files',
        stageEveryFileIn: (title: unknown) => `Stage every file in ${title}`,
        actionsFor: (title: unknown) => `Actions for ${title}`,
        moreChangesHiddenTheGroup: ' more changes hidden. The group’s checkbox still covers them all.',
        actionsForSChangesTo: (groupTitle: unknown, relativePath: unknown) =>
          `Actions for ${groupTitle}’s changes to ${relativePath}`,
        actionsFor2: (relativePath: unknown) => `Actions for ${relativePath}`,
      },
      // src/renderer/src/components/panels/git/gitChangesModel.ts
      gitChangesModel: {
        conflicts: 'Conflicts',
        repositoryRoot: 'Repository root',
        changes: 'Changes',
        untrackedFiles: 'Untracked files',
      },
      // src/renderer/src/components/panels/git/GitChangesToolbar.tsx
      gitChangesToolbar: {
        changedFiles: 'Changed files',
        refreshTheWorkingTree: 'Refresh the working tree',
        discardChangesInTheSelected: 'Discard changes in the selected files',
        moveToAnotherChangelist: (UNTRACKED_MOVE_REASON: unknown) =>
          `Move to another changelist — ${UNTRACKED_MOVE_REASON}`,
        moveToAnotherChangelist2: 'Move to another changelist',
        stashAllChanges: 'Stash all changes…',
        stashAllChanges2: 'Stash all changes',
        stopWritingTheCommitMessage: 'Stop writing the commit message',
        writeCommitMessage: (unavailableReason: unknown) => `Write commit message — ${unavailableReason}`,
        writeCommitMessageFromThe: 'Write commit message from the checked files',
        writeCommitMessage2: 'Write commit message',
        showDiff: 'Show diff',
        groupBy: (toLowerCase: unknown) => `Group by — ${toLowerCase}`,
        groupBy2: (toLowerCase: unknown) => `Group by ${toLowerCase}`,
        expandAllGroups: 'Expand all groups',
        collapseAllGroups: 'Collapse all groups',
        newChangelist: 'New changelist…',
        groupBy3: 'Group by',
      },
    },
    // src/renderer/src/components/panels/GitConflictResolverPanel.tsx
    gitConflictResolverPanel: {
      restartTheAppToEnable: 'Restart the app to enable the conflict resolver.',
      thisFileIsNotAvailable: 'This file is not available as a Git conflict.',
      conflictMarkersRemain: 'Conflict markers remain',
      theFileStillHasConflict: 'The file still has conflict markers. Mark it resolved anyway?',
      markResolved: 'Mark resolved',
      savedAndMarkedResolved: 'Saved and marked resolved.',
      unableToMarkResolved: 'Unable to mark resolved.',
      loadingConflict: 'Loading conflict',
      couldNotLoadTheConflict: 'Could not load the conflict',
      resolveConflict: 'Resolve conflict',
      conflicts: 'Conflicts',
      noConflictMarkersRemain: 'No conflict markers remain.',
      conflict: 'Conflict ',
      useBoth: 'Use both',
    },
    // src/renderer/src/components/panels/GitGraphView.tsx
    gitGraphView: {
      soft: 'Soft',
      keepChangesStaged: 'keep changes staged',
      mixed: 'Mixed',
      keepChangesUnstaged: 'keep changes unstaged',
      hard: 'Hard',
      discardChanges: 'discard changes',
      mergeCommitInto: (currentBranch: unknown) => `Merge commit into ${currentBranch}`,
      mergeInto: (label: unknown, currentBranch: unknown) => `Merge ${label} into ${currentBranch}`,
      rebaseOntoThisCommit: (currentBranch: unknown) => `Rebase ${currentBranch} onto this commit`,
      rebaseOnto: (currentBranch: unknown, label: unknown) => `Rebase ${currentBranch} onto ${label}`,
      cherryPickInto: (currentBranch: unknown) => `Cherry-pick into ${currentBranch}`,
      revertThisCommit: 'Revert this commit…',
      resetToHere: (currentBranch: unknown) => `Reset ${currentBranch} to here`,
      resetTo: (currentBranch: unknown, shortHash: unknown) => `Reset ${currentBranch} to ${shortHash}`,
      checkoutThisCommit: 'Checkout this commit',
      newBranchFromHere: 'New branch from here…',
      newTagFromHere: 'New tag from here…',
      copyHash: 'Copy hash',
      copySubject: 'Copy subject',
      openOnGitHub: 'Open on GitHub',
      rename: (branch: unknown) => `Rename ${branch}…`,
      delete: (branch: unknown) => `Delete ${branch}…`,
      commit: (shortHash: unknown, subject: unknown, value: unknown) => `Commit ${shortHash}: ${subject}${value}`,
      commitActions: (shortHash: unknown) => `Commit ${shortHash} actions`,
      loadingCommitGraph: 'Loading commit graph…',
      couldnTLoadTheCommit: "Couldn't load the commit graph.",
      tryAgain: 'Try again',
      noCommitsYet: 'No commits yet',
      returnTo: 'Return to ',
      detachedHEAD: 'Detached HEAD',
      notOnABranchNew: 'not on a branch. New commits here are easy to lose.',
      graph: 'Graph',
      totalShowing: ' total · showing ',
      loadOlderCommitsAcrossAll: 'Load older commits across all branches',
    },
    // src/renderer/src/components/panels/GitPanel.tsx
    gitPanel: {
      missing: 'Missing',
      prunable: 'Prunable',
      locked: 'Locked',
      mainCheckout: (basename: unknown) => `Main checkout - ${basename}`,
      restartTheAppToEnable: 'Restart the app to enable the commit graph.',
      unableToLoadTheCommit: 'Unable to load the commit graph.',
      replaceYourCommitMessage: 'Replace your commit message?',
      yourAgentWritesANew: 'Your agent writes a new one from the checked files.',
      replaceMessage: 'Replace message',
      discardChangesInFiles: (length: unknown) => `Discard changes in ${length} files?`,
      discardChangesTo: (relativePath: unknown) => `Discard changes to ${relativePath}?`,
      throwsAwayEveryChangeTo: 'Throws away every change to ',
      thisCanTBeUndone: '. This can’t be undone.',
      skippedThisListOwnsOnly: ' skipped because this changelist includes only part of',
      discard: '. Discard ',
      fromTheFileSOwn: ' from the file’s own row.',
      scopePath: 'Scope path: ',
      discardChanges: 'Discard changes',
      deleteTheChangelist: (name: unknown) => `Delete the changelist “${name}”?`,
      the: 'The ',
      inIt: ' in it ',
      toChangesFilesAndStaging: ' to Changes. Files and staging are untouched.',
      deleteChangelist: 'Delete changelist',
      deleteFiles: (length: unknown) => `Delete ${length} files?`,
      delete: (relativePath: unknown) => `Delete ${relativePath}?`,
      removes: 'Removes ',
      fromDiskIn: ' from disk in ',
      delete2: 'Delete',
      branchAlreadyCheckedOut: 'Branch already checked out',
      branch: 'Branch ',
      isAlreadyCheckedOutAt: ' is already checked out at:',
      gitMayRefuseToSwitch: 'Git may refuse to switch to it here.',
      switchAnyway: 'Switch anyway',
      mergeInto: (currentBranch: unknown) => `Merge into ${currentBranch}?`,
      merges: 'Merges ',
      conflictsAreLeftForYou: '. Conflicts are left for you to resolve.',
      merge: 'Merge',
      rebaseOnto: (currentBranch: unknown, subjectLabel: unknown) => `Rebase ${currentBranch} onto ${subjectLabel}?`,
      replays: 'Replays ',
      rewritingItsCommitHashesConflicts: ', rewriting its commit hashes. Conflicts pause it for you to resolve.',
      rebase: 'Rebase',
      cherryPickInto: (shortHash: unknown, currentBranch: unknown) => `Cherry-pick ${shortHash} into ${currentBranch}?`,
      applies: 'Applies “',
      onto: '” onto ',
      asANewCommitConflicts: ' as a new commit. Conflicts pause it for you to resolve.',
      cherryPick: 'Cherry-pick',
      revert: (shortHash: unknown) => `Revert ${shortHash}?`,
      thisCreatesANewCommit: 'This creates a new commit that undoes “',
      revertCommit: 'Revert commit',
      resetTo: (currentBranch: unknown, shortHash: unknown) => `Reset ${currentBranch} to ${shortHash}?`,
      thisMoves: 'This moves ',
      backTo: ' back to “',
      reset: ' reset).',
      hardReset: 'Hard reset',
      reset2: 'Reset',
      deleteBranch: (branchName: unknown) => `Delete branch ${branchName}?`,
      deleteBranch2: 'Delete branch',
      isNotFullyMerged: (branchName: unknown) => `${branchName} is not fully merged`,
      hasCommitsNotMergedAnywhere: ' has commits not merged anywhere else. Force-deleting makes them unreachable.',
      forceDelete: 'Force delete',
      rename: (branchName: unknown) => `Rename ${branchName}`,
      newBranchName: 'New branch name',
      rename2: 'Rename',
      abortThe: (label: unknown) => `Abort the ${label}?`,
      rollsTheWorkingTreeBack: 'Rolls the working tree back to before the ',
      abort: 'Abort',
      stashChanges: 'Stash changes',
      setsAsideAllLocalChanges: 'Sets aside all local changes, including untracked files.',
      messageOptional: 'Message (optional)',
      whatIsInThisStash: 'What is in this stash?',
      stash: 'Stash',
      drop: (ref: unknown) => `Drop ${ref}?`,
      deletesTheStash: 'Deletes the stash “',
      thisCanTBeUndone2: '”. This can’t be undone.',
      dropStash: 'Drop stash',
      checkout: (shortHash: unknown) => `Checkout ${shortHash}?`,
      detachesHEADAt: 'Detaches HEAD at ',
      commitsMadeHereAreEasy: '”. Commits made here are easy to lose without a branch.',
      checkoutCommit: 'Checkout commit',
      newBranchFrom: (shortHash: unknown) => `New branch from ${shortHash}`,
      branchName: 'Branch name',
      createSwitch: 'Create & switch',
      newTagAt: (shortHash: unknown) => `New tag at ${shortHash}`,
      tagName: 'Tag name',
      createTag: 'Create tag',
      openAFolderToUse: 'Open a folder to use Git controls.',
      thisFolderIsNotA: 'This folder is not a Git repository.',
      changes: 'Changes',
      changes1File: 'Changes · 1 file',
      changesFiles: (length: unknown) => `Changes \u00b7 ${length} files`,
      worktrees: 'Worktrees',
      worktrees1: 'Worktrees · 1',
      worktrees2: (worktreeCount: unknown) => `Worktrees \u00b7 ${worktreeCount}`,
      log: 'Log',
      log1Commit: 'Log · 1 commit',
      logCommits: (toLocaleString: unknown) => `Log \u00b7 ${toLocaleString} commits`,
      stashes: 'Stashes',
      stashes1: 'Stashes · 1',
      stashes2: (length: unknown) => `Stashes \u00b7 ${length}`,
      terminal: 'Terminal',
      gitPanelViews: 'Git panel views',
      from: (upstreamLabel: unknown) => ` from ${upstreamLabel}`,
      pullCommit: (behind: unknown, value: unknown, value2: unknown) => `Pull ${behind} commit${value}${value2}`,
      pullCommit2: (behind: unknown, value: unknown) => `Pull ${behind} commit${value}`,
      to: (upstreamLabel: unknown) => ` to ${upstreamLabel}`,
      pushCommit: (ahead: unknown, value: unknown, value2: unknown) => `Push ${ahead} commit${value}${value2}`,
      pushCommit2: (ahead: unknown, value: unknown) => `Push ${ahead} commit${value}`,
      fetchAndRefresh: (syncSummary: unknown) => `Fetch and refresh \u00b7 ${syncSummary}`,
      fetchAndRefresh2: 'Fetch and refresh',
      restoreThisWorktreeToWork: 'restore this worktree to work in it.',
      branch2: 'Branch',
      currentBranch: 'Current branch',
      worktree: 'Worktree',
      activeWorktree: 'Active worktree',
      reviewChangesAgainst: (baseRef: unknown) => `Review changes against ${baseRef}`,
      reviewChanges: 'Review changes',
      continue: 'Continue',
      inProgress: ' in progress',
      resolveConflictsThenContinueOr: 'resolve conflicts, then continue, or abort to roll back.',
      workingTreeClean: 'Working tree clean',
      loadingGitStatus: 'Loading Git status…',
      conflicts: 'Conflicts (',
      openConflicted: (relativePath: unknown) => `Open ${relativePath}, conflicted`,
      resolve: (relativePath: unknown) => `Resolve ${relativePath}`,
      resolve2: 'Resolve',
      noStashes: 'No stashes',
      reapplyAndDropIt: (ref: unknown) => `Reapply ${ref} and drop it`,
      pop: (ref: unknown) => `Pop ${ref}`,
      pop2: 'Pop',
      reapplyAndKeepIt: (ref: unknown) => `Reapply ${ref} and keep it`,
      apply: (ref: unknown) => `Apply ${ref}`,
      apply2: 'Apply',
      delete3: (ref: unknown) => `Delete ${ref}`,
      drop2: (ref: unknown) => `Drop ${ref}`,
      drop3: 'Drop',
      commitScope: 'Commit scope',
      commitMessage: 'Commit message',
      commitPush: 'Commit & Push…',
      commit: 'Commit',
    },
    // src/renderer/src/components/panels/PlainTerminalPanel.tsx
    plainTerminalPanel: {
      terminalExited: 'Terminal exited',
      terminalExitedWithCode: (code: unknown) => `Terminal exited with code ${code}.`,
      terminalFailedToStart: 'Terminal failed to start',
      terminalWasNotStarted: 'Terminal was not started',
      failedToStartTerminal: 'Failed to start terminal.',
      couldNotDropTheCommit: 'Could not drop the commit into the terminal.',
      couldNotDropTheFile: 'Could not drop the file into the terminal.',
    },
    // src/renderer/src/components/panels/TerminalView.tsx
    terminalView: {
      unableToResolveWorkspaceKnowledge: 'Unable to resolve workspace knowledge.',
      wasNotStarted: (value: unknown) => `${value} was not started`,
      agentTerminalIsMissingIts: 'Agent terminal is missing its CLI selection.',
      exited: (value: unknown) => `${value} exited`,
      terminalExitedWithCode: (code: unknown) => `Terminal exited with code ${code}.`,
      failedToStart: (value: unknown) => `${value} failed to start`,
      failedToResumeTerminal: 'Failed to resume terminal.',
      failedToStartTerminal: 'Failed to start terminal.',
      couldNotDropTheSkill: 'Could not drop the skill into the terminal.',
      couldNotDropTheCommit: 'Could not drop the commit into the terminal.',
      couldNotDropTheFile: 'Could not drop the file into the terminal.',
      resumingAgent: 'Resuming agent',
    },
  },
  phone: {
    // mobile/src/features/conversations/KnowledgeBaseSheet.tsx, knowledgeBaseLogic.ts and api/tailnetWorkspaces.ts
    knowledgeBase: {
      knowledgeBase: 'Knowledge base',
      kinds: { folder: 'Folder', repository: 'GitHub repository', mcp: 'MCP server' },
      dontUse: "Don't use a knowledge base",
      back: 'Back',
      recent: 'Recent',
      folderOnDesktop: 'A folder on the desktop',
      repositoryPlaceholder: 'owner/name or a GitHub link',
      yourRepositories: 'Your repositories',
      readingRepositories: 'Reading your repositories…',
      installed: 'Installed',
      noServers: 'No MCP servers are installed on the desktop.',
      reading: 'Reading the knowledge base…',
      desktopNeedsUpdate: "This desktop can't keep a knowledge base yet. Update BuildDog there.",
      couldNotSet: (message: string) => `Couldn't set the knowledge base. ${message}`,
    },
    api: {
      // mobile/src/api/chatLifecycle.ts
      chatLifecycle: {
        desktopCannotMove: "This desktop can't move chats yet. Update BuildDog there first.",
      },
      // mobile/src/api/conversationLaunch.ts
      conversationLaunch: {
        thisPhoneIsNoLonger: (machine: unknown) => `This phone is no longer paired with ${machine}.`,
        pairAgainFromSettings: 'Pair again from Settings.',
        didNotAnswer: (machine: unknown) => `${machine} did not answer.`,
        isTailscaleUpOnBoth: 'Is Tailscale up on both devices?',
        cannotStartChatAgentsYet: (machine: unknown) => `${machine} cannot start chat agents yet.`,
        updateStudioThereFirst: 'Update BuildDog there first.',
        chat: 'Chat',
        tookTooLongToStart: (machine: unknown) => `${machine} took too long to start the chat.`,
        ifItStartedItIs: 'If it started, it is under Chats.',
        didnTSayWhichChat: (machine: unknown) => `${machine} didn't say which chat it started.`,
        findItUnderChats: 'Find it under Chats.',
      },
      // mobile/src/api/desktopConversations.ts
      desktopConversations: {
        theDesktopCouldNotAnswer: "Couldn't reach the desktop.",
        thisDesktopDoesNotTake: "This version of the app can't do that yet.",
      },
      // mobile/src/api/pullRequests.ts
      pullRequests: {
        couldnTReadThisPull: "Couldn't read this pull request from the desktop.",
        couldnTReadThisFile: "Couldn't read this file from the desktop.",
      },
      // mobile/src/api/scheduledAgents.ts
      scheduledAgents: {
        scheduledAgent: 'Scheduled agent',
        theDesktopDidNotConfirm: 'The desktop did not confirm the schedule.',
      },
      // mobile/src/api/tailnetControlClient.ts
      tailnetControlClient: {
        canTReachTheDesktop:
          "Can't reach the desktop. Check Tailscale on both devices and remote control on the desktop.",
        theDesktopRefusedThePairing: (gatewayError: unknown) => `The desktop refused the pairing: ${gatewayError}.`,
        codeRefusedCodesAreSingle: 'Code refused. Codes are single-use and expire — make a new one on the desktop.',
        theDesktopReturnedAnInvalid: 'The desktop returned an invalid pairing response.',
        theDesktopDidNotAnswer: "The desktop didn't respond.",
        theDesktopAnswered: (status: unknown) => `The desktop sent an unexpected response (HTTP ${status}).`,
        thisDeviceIsNoLonger: 'This device is no longer paired with the desktop.',
      },
    },
    backlog: {
      // mobile/src/features/backlog/BacklogFilterSheet.tsx
      backlogFilterSheet: {
        viewSortAndGroup: 'View, sort and group',
        view: 'View',
        sortBy: 'Sort by',
        group: 'Group',
      },
      // mobile/src/features/backlog/BacklogItemDetailScreen.tsx
      backlogItemDetailScreen: {
        backlog: 'Backlog',
        item: 'Item',
        notInTheLatestSync: 'Not in the latest sync. Pull to refresh.',
        epic: 'Epic',
        updated: 'Updated ',
        excerpt: 'Excerpt',
        noExcerptOpenItOn: 'No excerpt. Open it on the desktop.',
        triage: 'Triage',
        type: 'Type',
        difficulty: 'Difficulty',
        criticality: 'Criticality',
        updating: 'Updating…',
        markReady: 'Mark ready',
        moveBackToIdea: 'Move back to idea',
        backlogActionsArenTAvailable: 'Backlog actions aren’t available in this session.',
      },
      // mobile/src/features/backlog/backlogLogic.ts
      backlogLogic: {
        backlogUnavailable: 'Backlog unavailable',
        loadingBacklog: 'Loading backlog',
        fetchingBacklogItemsFromYour: 'Fetching backlog items from your desktop.',
        noBacklogForThisProject: 'No backlog for this project',
        theDesktopSentNoBacklog: (projectName: unknown) =>
          `The desktop sent no backlog for ${projectName}. Try another project in the header.`,
        noBacklogItems: 'No backlog items',
        hasNoneYetAddThem: (projectName: unknown) =>
          `${projectName} has none yet. Add them under backlog/ on the desktop, or switch project.`,
        addItemsUnderBacklogOn: "Add items under backlog/ on the desktop and they'll show here.",
      },
      // mobile/src/features/backlog/BacklogRow.tsx
      backlogRow: {
        opensTheItem: 'Opens the item',
      },
      // mobile/src/features/backlog/BacklogScreen.tsx
      backlogScreen: {
        searchBacklog: 'Search backlog',
        searchTitleIdExcerpt: 'Search title, id, excerpt',
        filtersActive: 'Filters, active',
        filters: 'Filters',
        backlog: 'Backlog',
        opensTheEpic: 'Opens the epic',
        epic: (title: unknown, value: unknown) => `Epic ${title}${value}`,
        loadingBacklog: 'Loading backlog',
        noMatches: 'No matches',
        noItemsMatchClearThe: 'No items match. Clear the search or filters.',
        tryAgain: 'Try again',
      },
    },
    canvas: {
      // mobile/src/features/canvas/CanvasBoardScreen.tsx
      canvasBoardScreen: {
        thisPhoneIsNoLonger: 'This phone is no longer paired with that desktop.',
        couldNotBeReached: (machine: unknown) => `${machine} could not be reached.`,
        back: 'Back',
        thisBoardCouldNotBe: 'This board could not be shown',
        opensThePictureFullScreen: 'Opens the picture full screen.',
        theBoard: (name: unknown) => `The board ${name}`,
        askingForThisBoard: (machine: unknown) => `Asking ${machine} for this board`,
        starting: 'Starting…',
        continueInANewChat: 'Continue in a new chat',
        refreshing: 'Refreshing…',
        tryAgain: 'Try again',
        refresh: 'Refresh',
      },
      // mobile/src/features/canvas/canvasLogic.ts
      canvasLogic: {
        thisBoardSProjectIs: (machine: unknown) =>
          `This board's project is gone from ${machine}. Update BuildDog there, or continue from a chat on ${machine}.`,
      },
      // mobile/src/features/canvas/CanvasesScreen.tsx
      canvasesScreen: {
        back: 'Back',
        canvases: 'Canvases',
        readingTheDesktopsBoards: "Reading the desktops' boards",
        noBoardsYetWhenAn: "No boards yet. When an agent draws on a desktop's Canvas, it shows here.",
        opensAPictureOfThe: 'Opens a picture of the board.',
        noBoardsOn: 'No boards on ',
      },
    },
    components: {
      // mobile/src/components/BottomSheet.tsx
      bottomSheet: {
        close: (title: unknown) => `Close ${title}`,
      },
      // mobile/src/components/Chip.tsx
      chip: {
        saysTheFullName: 'Shows the full name.',
      },
      // mobile/src/components/CopyButton.tsx
      copyButton: {
        copied: 'Copied',
      },
      document: {
        // mobile/src/components/document/DocumentModeToggle.tsx
        documentModeToggle: {
          document: 'Document',
          hTMLPreview: 'HTML preview',
        },
        // mobile/src/components/document/DocumentView.tsx
        documentView: {
          thisDocumentIsEmpty: 'This document is empty.',
          source: (title: unknown) => `${title} source`,
        },
        // mobile/src/components/document/MarkdownDocument.tsx
        markdownDocument: {
          quote: (n: unknown) => `Quote ${n}`,
          imageNotLoaded: 'Image not loaded — ',
        },
        rich: {
          // mobile/src/components/document/rich/ReplyBlocks.tsx
          replyBlocks: {
            diagram: 'Diagram',
            showTheDiagram: 'Show the diagram',
            source: 'Source',
            showTheDiagramSSource: "Show the diagram's source",
            diagram2: (value: unknown) => `Diagram: ${value}`,
          },
          // mobile/src/components/document/rich/VisualBlock.tsx
          visualBlock: {
            visual: 'Visual',
            showTheVisual: 'Show the visual',
            source: 'Source',
            showTheVisualSSource: "Show the visual's source",
          },
        },
        // mobile/src/components/document/SourceBlock.tsx
        sourceBlock: {
          copyCode: 'Copy code',
        },
      },
      // mobile/src/components/ExpandingSearch.tsx
      expandingSearch: {
        closeSearch: 'Close search',
      },
      glyphs: {
        // mobile/src/components/glyphs/AgentGlyph.tsx
        agentGlyph: {
          agentWorking: 'Agent working',
        },
        preview: {
          // mobile/src/components/glyphs/__preview__/GlyphSheet.tsx
          glyphSheet: {
            glyphPack: 'Glyph pack — ',
            lifecycle: 'Lifecycle',
            shapeCarriesTheStateTone: 'Shape carries the state; tone only reinforces it.',
            inProgressLive: 'In progress · live',
            status: 'Status',
            aShapePerToneNever: 'A shape per tone, never a dot. Working is the working mark.',
            agentCharacters: 'Agent characters',
            everyDrawingInEveryState: 'Every drawing in every state; the season picks one per agent.',
            backlogType: 'Backlog type',
            epicRollsUpWorkThe: 'Epic rolls up work; the rest are leaves.',
            triage: 'Triage',
            unsetReadsAsACalm: 'Unset reads as a calm dash, never a warning.',
            chromeTabs: 'Chrome — tabs',
            mutedAtRestOneAccent: 'Muted at rest, one accent when active.',
            backlog: 'Backlog',
            settings: 'Settings',
            backlogActive: 'Backlog · active',
            settingsActive: 'Settings · active',
            chromeControls: 'Chrome — controls',
            chevronUp: 'Chevron up',
            chevronRight: 'Chevron right',
            chevronDown: 'Chevron down',
            chevronLeft: 'Chevron left',
            filter: 'Filter',
            gear: 'Gear',
            close: 'Close',
            expand: 'Expand',
            collapse: 'Collapse',
            search: 'Search',
            sizeRamp: 'Size ramp',
            xs14Sm16Md: 'xs 14 · sm 16 · md 18 · lg 22',
            skillMarks: 'Skill marks',
            aWordInTheName: 'A word in the name picks a glyph; a name no word matches is hashed to a quieter shape.',
          },
        },
        // mobile/src/components/glyphs/Triage.tsx
        triage: {
          size: (value: unknown) => `Size ${value}`,
          sizeUnestimated: 'Size unestimated',
          noPrioritySet: 'No priority set',
        },
      },
      // mobile/src/components/ScreenHeader.tsx
      screenHeader: {
        goBack: 'Go back',
      },
      // mobile/src/components/SidePanel.tsx
      sidePanel: {
        close: (title: unknown) => `Close ${title}`,
      },
      // mobile/src/components/BuildDogMark.tsx
      sprintEngineMonogram: {
        sprintEngine: 'BuildDog',
      },
      // mobile/src/components/BuildDogWordmark.tsx
      sprintEngineWordmark: {
        sprintEngine: 'BuildDog',
      },
      // mobile/src/components/StaleSnapshotBanner.tsx
      staleSnapshotBanner: {
        showingTheLastUpdate: 'Showing the last update',
      },
      // mobile/src/components/Toast.tsx
      toast: {
        dismiss: 'Dismiss',
      },
    },
    conversations: {
      // mobile/src/features/conversations/AttachedFileCards.tsx
      attachedFileCards: {
        attachedFiles: 'Attached files',
        showItsPath: 'Show its path',
        longPressToShowWhere: 'Long press to show where it is on the desktop.',
        attachedFile: (name: unknown, label: unknown) => `Attached file ${name}, ${label}`,
      },
      // mobile/src/features/conversations/attachedFiles.ts
      attachedFiles: {
        file: 'File',
      },
      // mobile/src/features/conversations/ChatComposer.tsx
      chatComposer: {
        opensTheMessageFullScreen: 'Opens the message full screen to read and edit it.',
        expandTheMessage: 'Expand the message',
        remove: (name: unknown) => `Remove ${name}`,
        file: (name: unknown) => `File ${name}`,
        addingAPicture: 'Adding a picture',
        collapseTheMessage: 'Collapse the message',
      },
      // mobile/src/features/conversations/chatFiles.ts
      chatFiles: {
        chooseAFileSmallerThan: (megabytes: unknown) => `Choose a file smaller than ${megabytes}.`,
        thatFileIsEmpty: 'That file is empty.',
      },
      // mobile/src/features/conversations/ChatLinkScreen.tsx
      chatLinkScreen: {
        openChat: 'Open chat',
        lookingForTheChatOn: 'Looking for the chat on your desktops',
        thisChatIsOnSeveral: 'This chat is on several desktops. Open it on:',
        on: (title: unknown, desktopName: unknown) => `${title} on ${desktopName}`,
        tryAgain: 'Try again',
      },
      // mobile/src/features/conversations/ChatPage.tsx
      chatPage: {
        changes: 'Changes',
        subagents: 'Subagents',
        browser: 'Browser',
        canvas: 'Canvas',
        library: 'Library',
        whatTheAgentTouchesShows:
          'When the agent changes files, starts subagents or opens a page or board, they will be listed here.',
        fromYou: 'From you',
        fromTheAgent: 'From the agent',
        thisDesktopDoesnTSend: "This desktop doesn't send pictures yet.",
        usage: 'Usage',
        aPageInTheDesktop: "A page in the desktop's browser",
        aBoardOnTheDesktop: 'A board on the desktop',
        theDesktopSBoards: "The desktop's boards",
        drawnOnADesktopBoard: 'To see this board, open Canvas on the desktop.',
        backToTheChat: 'Back to the chat',
        back: 'Back',
      },
      // mobile/src/features/conversations/ChatsContext.tsx
      chatsContext: {
        settled: (title: unknown) => `Settled “${title}”.`,
        undo: 'Undo',
        couldnTBringBack: (title: unknown) => `Couldn't bring back “${title}”.`,
        theDesktopDidNotAnswer: "The desktop didn't respond.",
        couldnTSettle: (title: unknown) => `Couldn't settle “${title}”.`,
        snoozed: (title: unknown) => `Snoozed “${title}”.`,
        itWakes: (snoozeWakeWords: unknown) => `It wakes ${snoozeWakeWords}.`,
        couldnTWake: (title: unknown) => `Couldn't wake “${title}”.`,
        couldnTSnooze: (title: unknown) => `Couldn't snooze “${title}”.`,
        couldnTMarkUnread: (title: unknown) => `Couldn't mark “${title}” unread.`,
        couldnTMove: (title: unknown) => `Couldn't move “${title}”.`,
        movedTo: (title: unknown, project: unknown) => `Moved “${title}” to ${project}.`,
      },
      // mobile/src/features/conversations/ChooseProjectScreen.tsx
      chooseProjectScreen: {
        cancel: 'Cancel',
        chooseProject: 'Choose project',
        readingTheDesktopsProjects: "Reading the desktops' projects",
        noProjectsOpenOnA: 'No projects open on a paired desktop. Open one in BuildDog to see it here.',
        on: (projectName: unknown, name: unknown) => `${projectName} on ${name}`,
      },
      // mobile/src/features/conversations/composerOptions.ts
      composerOptions: {
        startAs: 'Start as',
        schedule: 'Schedule',
        chooseAnImageSmallerThan: (round: unknown) => `Choose an image smaller than ${round} MB.`,
        chooseAJPEGPNGGIF: 'Choose a JPEG, PNG, GIF, or WebP image.',
      },
      // mobile/src/features/conversations/ComposerStrip.tsx
      composerStrip: {
        more: (join: unknown) => `More: ${join}`,
        more2: 'More',
      },
      // mobile/src/features/conversations/ChatPills.tsx
      chatPills: {
        rowLabel: 'What this chat has going on',
        hide: 'Hide agent activity',
        showPills: 'See agent activity',
        agentsWorking: (count: number) => (count === 1 ? '1 sub-agent working' : `${count} sub-agents working`),
        working: 'Working',
        waitingOnYou: 'Waiting on you',
        tasks: 'Tasks',
        tasksPill: (completed: number, total: number) => `Tasks, ${completed} of ${total} done`,
        goal: 'Goal',
        goalPill: (objective: string) => `Goal: ${objective}`,
        step: { completed: 'Done', in_progress: 'In progress', pending: 'Pending' } as Record<
          'completed' | 'in_progress' | 'pending',
          string
        >,
        pullRequestPill: (number: number, more: number) =>
          more > 0 ? `Pull request #${number} and ${more} more` : `Pull request #${number}`,
        running: 'Running',
        runningPill: (servers: number, tasks: number) =>
          [
            servers > 0 ? (servers === 1 ? '1 server' : `${servers} servers`) : null,
            tasks > 0 ? (tasks === 1 ? '1 background task' : `${tasks} background tasks`) : null,
          ]
            .filter(Boolean)
            .join(' and ') + ' running',
        taskKind: { command: 'Command', monitor: 'Monitor', task: 'Background task' } as Record<
          'command' | 'monitor' | 'task',
          string
        >,
        stop: 'Stop',
        scheduled: 'Scheduled',
        scheduledPill: (count: number) => (count === 1 ? '1 scheduled message' : `${count} scheduled messages`),
      },
      // mobile/src/features/conversations/ChatActionsSheet.tsx (the action names are the desktop's)
      chatActions: {
        disconnectedBeforeAnswering:
          'The desktop disconnected before answering. Check the chat before trying again: it may have been done.',
        refused: 'The desktop did not do that.',
        withPicturesTitle: 'Do this one on the desktop',
        withPicturesBody:
          'This message has pictures or files, and the phone would give back only its words. Fork or rewind it on the desktop.',
        // Before a clock time on Fork from… and Rewind to…, as the desktop's pages word it.
        yesterday: 'Yesterday',

        rewindTitle: 'Rewind to before this message?',
        rewindBody:
          'This message and everything after it leave the conversation, and the message comes back to the box. Files stay as they are.',
        rewind: 'Rewind',
        cancel: 'Cancel',
        forked: (name: string) => `Forked as ${name}`,
        back: 'Back',
      },
      // mobile/src/features/conversations/ComposerTray.tsx
      composerTray: {
        dismiss: 'Dismiss',
        activeNotices: 'Active warnings and errors',
        switchNotice: (current: number, total: number) => `Switch warning (${current} of ${total})`,
        minimise: 'Minimise to one line',
        show: 'Show',
        thingsNeedYou: (count: number, said: string | null) =>
          said
            ? count > 1
              ? `${count} things need you: ${said}`
              : said
            : `${count} ${count === 1 ? 'thing needs' : 'things need'} you`,
      },
      // mobile/src/features/conversations/ConversationAgentScreen.tsx
      conversationAgentScreen: {
        subagent: 'Subagent',
        back: 'Back',
        agentWorking: 'Agent working',
        now: 'Now ',
        steps: 'Steps',
        sentViaTheMainChat: 'The subagent reads this at its next step.',
        subagents: 'Subagents · ',
        report: 'Report',
        toReachThisSubagentSpeak: 'To message this subagent, use the main chat.',
        goToTheMainChat: 'Go to the main chat',
        messageThisSubagent: 'Message this subagent',
        sendAMessage: 'Send a message',
        send: 'Send',
        soFar: ' so far',
      },
      // mobile/src/features/conversations/ConversationAgentsScreen.tsx
      conversationAgentsScreen: {
        subagents: 'Subagents',
        openTheChatToFollow: 'Open the chat to follow its subagents.',
        noSubagentsYet: 'No subagents yet',
        olderSubagentsAreInEarlier: 'Older subagents are in earlier turns. Load them in the chat.',
        updateTheDesktopToSee: 'Update the desktop to see subagents started with BuildDog.',
      },
      // mobile/src/features/conversations/ConversationChangesScreen.tsx
      conversationChangesScreen: {
        changedFiles: 'Changed files',
        loadingChanges: 'Loading changes',
        loadingChanges2: 'Loading changes…',
        tryAgain: 'Try again',
      },
      // mobile/src/features/conversations/ConversationFileDiffScreen.tsx
      conversationFileDiffScreen: {
        changedFiles: 'Changed files',
        loadingDiff: 'Loading diff',
        loadingDiff2: 'Loading diff…',
        tryAgain: 'Try again',
        previousFile: 'Previous file',
        nextFile: 'Next file',
        noLineChangesTheFile: 'No line changes: the file is empty or only its mode changed.',
        in: (context: unknown) => `, in ${context}`,
        changesFromLine: (value: unknown, value2: unknown) => `Changes from line ${value}${value2}`,
        line: (value: unknown, value2: unknown, value3: unknown) => `${value} line ${value2}: ${value3}`,
      },
      // mobile/src/features/conversations/ConversationImage.tsx
      conversationImage: {
        opensThePictureFullScreen: 'Opens the picture full screen.',
        loadingImage: 'Loading image',
        closePicture: 'Close picture',
      },
      // mobile/src/features/conversations/conversationImageLogic.ts
      conversationImageLogic: {
        generatedImage: 'Generated image',
        image: 'Image',
      },
      // mobile/src/features/conversations/ConversationLinkScreen.tsx
      conversationLinkScreen: {
        conversation: 'Conversation',
        tryAgain: 'Try again',
      },
      // mobile/src/features/conversations/conversationListLogic.ts
      conversationListLogic: {
        chat: 'Chat',
      },
      // mobile/src/features/conversations/conversationLogic.ts
      conversationLogic: {
        default: (value: unknown) => `${value} default`,
      },
      // mobile/src/features/conversations/conversationParts.tsx
      conversationParts: {
        thinking: 'Thinking',
        thinkingNow: 'Thinking…',
        reasoning: 'Reasoning',
        linkCannotBeOpened: 'This link cannot be opened from a conversation.',
        failed: (summary: unknown, failed: unknown) => `${summary}, ${failed} failed`,
        sideQuestion: (question: unknown) => `Side question: ${question}`,
        sideQuestion2: 'Side question',
        answerTooLongToKeep: 'Response truncated; showing the beginning.',
        itsReply: (title: unknown) => `${title}. Its reply`,
        itsStartWasCutTo: "Earlier text was truncated. Open the agent's chat to see the full reply.",
        failureDetails: 'Details',
        failureDetailsOf: (title: unknown) => `${title}. Details`,
      },
      // mobile/src/features/conversations/ConversationPlanScreen.tsx
      conversationPlanScreen: {
        plan: 'Plan',
      },
      // mobile/src/features/conversations/ConversationScreen.tsx
      conversationScreen: {
        commandOutput: 'Command output',
        chat: 'Chat',
        viewChangedFiles: 'View changed files',
        branch: 'Branch',
        pullRequest: 'Pull request',
        servers: 'Servers',
        server: 'Server',
        model: 'Model',
        permissions: 'Permissions',
        context: 'Context',
        usage: 'Usage',
        goBack: 'Go back',
        chatDetailsAndWhatIts: 'Chat details and what its agent touched',
        chatDetails: (chatTitle: unknown) => `${chatTitle}, chat details`,
        goesToTheChatThat: 'Goes to the chat that started this subagent.',
        subagentOf: (name: unknown) => `Subagent of ${name}`,
        subagentOf2: 'Subagent of ',
        loadEarlierMessages: 'Load earlier messages',
        partOfThisChatWas: "Part of this chat was too long to send, so it's cut short.",
        showInFull: 'Show in full',
        remove: 'Remove',
        sendNow: 'Send now',
        discard: 'Discard',
        working: 'Working',
        seeSubagents: 'See subagents',
        loading: 'Loading',
        loading2: 'Loading…',
        pairAgain: 'Pair again',
        tryAgain: 'Try again',
        previousRequest: 'Previous request',
        nextRequest: 'Next request',
        retry: 'Retry',
        edit: 'Edit',
        delete: 'Delete',
        scheduledMessage: (scheduledMessageStatus: unknown, messageInline: unknown) =>
          `Scheduled message. ${scheduledMessageStatus}: ${messageInline}`,
        compact: 'Compact',
        stop: 'Stop',
        finishingDictation: 'Finishing dictation',
        saving: 'Saving',
        schedule: 'Schedule',
        sendWhenOnline: 'Send when online',
        send: 'Send',
        message: 'Message',
        reply: 'Reply…',
        toReachThisSubagentSpeak: 'To message this subagent, use ',
        thisPairingMayFollowThe: 'This pairing lets you read this chat but not send to it.',
        theMainChat: 'the main chat',
        theParentAgent: 'the parent agent',
        goTo: (value: unknown) => `Go to ${value}`,
        readOnlyPairWithConversation:
          'This phone can only read this chat. To send or respond, pair again with conversation control.',
        access: 'Access',
        markUnread: 'Mark unread',
        settle: 'Settle',
        changedFiles: 'Changed files',
        copyMessage: 'Copy message',
        said: (STUDIO_NAME: unknown) => `${STUDIO_NAME} said`,
        said2: (STUDIO_NAME: unknown, text: unknown) => `${STUDIO_NAME} said: ${text}`,
        copyReply: 'Copy reply',
        opensTheFilesThisTurn: 'Opens the files this turn changed.',
        newSinceYouLastLooked: 'New since you last looked',
        new: 'New',
        stopsTheReplyTheQueued: 'Stops the reply; the queued message then sends',
        stopAndSend: 'Stop and send',
        takesItBackFromThe: 'Cancels this queued message without sending it.',
        takesItBackFromThe2: 'Moves this queued message back into the composer.',
        takesItBackIntoThe: 'Moves this message back into the composer.',
        scrollsToTheEndOf: 'Scrolls to the end of the chat.',
        pLAN: 'PLAN',
        openPlan: 'Open plan',
        reviewThePlan: 'Review the plan',
        willStartOnItOnce: ' will start on it once you approve.',
        requestedByASubagent: 'Requested by a subagent',
        approvePlan: 'Approve plan',
        deny: 'Deny',
        answer: (label: unknown) => `Answer: ${label}`,
        yourAnswer: 'Your answer',
        back: 'Back',
        allowOnce: 'Allow once',
        allowForThisConversation: 'Allow for this conversation',
        bypassPermissions: 'Bypass permissions',
        allowThenBypassPermissionsFor: 'Allow, then bypass permissions for this chat',
        runsOn: 'Runs on',
        reachedThrough: 'Reached through',
        machine: 'Machine',
        address: 'Address',
        agent: 'Agent',
        runs: 'Runs',
      },
      // mobile/src/features/conversations/conversationListLogic.ts
      chatListStale: {
        thisDesktop: 'This desktop',
        signedOut: (desktop: unknown) => `${desktop} no longer accepts this phone.`,
        notAnswering: (desktop: unknown) => `${desktop} is offline.`,
        chatsFrom: (ago: unknown) => `Its chats here are from ${ago}.`,
        pairAgain: 'Pair again',
        didNotAnswer: "The desktop didn't respond in time.",
      },
      // mobile/src/features/conversations/ConversationsScreen.tsx
      conversationsScreen: {
        snoozed: 'Snoozed',
        earlier: 'Earlier',
        searchChatsByTitleProject: 'Search chats by title, project or machine',
        searchChats: 'Search chats',
        scheduledAgents: 'Scheduled agents',
        noticesOpen: (noticeCount: unknown) => `Notices, ${noticeCount} open`,
        notices: 'Notices',
        settings: 'Settings',
        unavailableCheckTheTailnetThen: ' unavailable. Check the tailnet, then refresh.',
        new: 'New',
        chat: 'Chat',
        markUnread: 'Mark unread',
        snooze: 'Snooze',
        wakeNow: 'Wake now',
        settle: 'Settle',
        snooze2: (title: unknown) => `Snooze “${title}”`,
        moveToProject: 'Move to project',
        moveTitle: (title: unknown) => `Move “${title}” to`,
        inAWorktree: 'In a worktree of its project, where it stays',
        readingProjects: 'Reading the desktop’s projects',
        noOtherProject: 'No other project is open on this desktop.',
        current: 'It is here now',
        openPullRequest: (text: unknown) => `Open pull request ${text}`,
        wake: 'Wake',
        snoozed2: (count: unknown, value: unknown) => `Snoozed, ${count} ${value}`,
      },
      // mobile/src/features/conversations/followUp.ts
      followUp: {
        send: 'Send',
        queue: 'Queue',
        sendsWhenThisTurnEnds: 'Sends when this turn ends.',
        steer: 'Steer',
        goesIntoThisTurnNow: 'Goes into this turn now. Long-press to queue instead.',
        sendsWhenThisTurnEnds2: 'Sends when this turn ends. Long-press to steer now.',
      },
      // mobile/src/features/conversations/jumpToLatest.ts
      jumpToLatest: {
        jumpToLatest: 'Jump to latest',
        jumpToLatest2: (label: unknown) => `${label}, jump to latest`,
      },
      // mobile/src/features/conversations/launchLogic.ts
      launchLogic: {
        standard: 'Standard',
        manual: 'Manual',
        asksBeforeEveryEditAnd: 'Asks before every edit and command.',
        auto: 'Auto',
        editsGoThroughCommandsAnd: 'Edits go through; commands and the rest ask.',
        bypassPermissions: 'Bypass permissions',
        skipsEveryPromptTrustedRepos: 'Skips every prompt. Trusted repos only.',
        noFlag: 'No flag',
        noFlagTheCLIS: "No flag; the CLI's own settings decide.",
      },
      // mobile/src/features/conversations/modelPickerLogic.ts
      modelPickerLogic: {
        standard: 'Standard',
      },
      // mobile/src/features/conversations/ModelPickerSheet.tsx
      modelPickerSheet: {
        done: 'Done',
        provider: 'Provider',
        search: (title: unknown) => `Search ${title}`,
        searchModels: 'Search models…',
        contextWindow: 'Context window',
        contextWindow2: (label: unknown) => `${label} context window`,
        access: (label: unknown) => `Access, ${label}`,
        access2: 'Access',
        new: 'New',
        reasoning: 'Reasoning',
        default: 'Default',
        reasoningEffort: 'Reasoning effort',
      },
      // mobile/src/features/conversations/NewChatScreen.tsx
      newChatScreen: {
        thatTimeHasPassedPick: 'That time has passed. Pick one ahead.',
        didNotScheduleIt: (desktopName: unknown) => `${desktopName} did not schedule it.`,
        theChatDidNotStart: 'The chat did not start.',
        theFileCouldNotBe: 'The file could not be added.',
        thePictureCouldNotBe: 'The picture could not be added.',
        isnTOpenOnOpen: (projectName: unknown, name: unknown) =>
          `${projectName} isn't open on ${name}. Open it there, or pick another machine.`,
        didnTAnswerIsTailscale: (name: unknown) => `${name} didn't answer. Is Tailscale up on both devices?`,
        runsOn: (desktopName: unknown) => `Runs on ${desktopName}`,
        chooseTheMachineItRuns: 'Choose the machine it runs on.',
        project: (projectName: unknown) => `Project ${projectName}`,
        worktree: 'Worktree',
        noWorktree: 'No worktree',
        runsInItsOwnWorktree: 'Runs in its own worktree. Turn off to use the project folder.',
        runInItsOwnWorktree: 'Run in its own worktree.',
        from: (fromBranch: unknown) => `From ${fromBranch}`,
        aNewWorktreeFrom: (fromBranch: unknown) => `A new worktree from ${fromBranch}`,
        branchWorktree: (branch: unknown, worktree: unknown) => `Branch ${branch} · worktree ${worktree}`,
        branch: (branch: unknown) => `Branch ${branch}`,
        branchInWorktree: (branch: unknown, worktree: unknown) => `Branch ${branch}, in worktree ${worktree}`,
        backToProjects: 'Back to projects',
        new: 'New',
        startWithoutAWorktree: 'Start without a worktree',
        finishingDictation: 'Finishing dictation',
        scheduling: 'Scheduling',
        startingTheChat: 'Starting the chat',
        schedule: 'Schedule',
        startChat: 'Start chat',
        describeATaskIn: (projectName: unknown) => `Describe a task in ${projectName}`,
        access: (label: unknown) => `Access, ${label}`,
        desktopDefault: 'Desktop default',
        desktopDefaultModel: 'The desktop uses the CLI and model it used last.',
        done: 'Done',
        agentAndModel: 'Agent and model',
        access2: 'Access',
        runOn: 'Run on',
        lookingFor: 'Looking for ',
        there: ' there…',
      },
      // mobile/src/features/conversations/ParentLink.tsx
      parentLink: {
        opensTheChatOrAgent: 'Opens the chat or agent that started it',
      },
      // mobile/src/features/conversations/photoLaunch.ts
      photoLaunch: {
        chatStartedOnButThe: (machine: unknown) =>
          `Chat started on ${machine}, but the pictures couldn't be sent. Find it under Chats.`,
        chatStartedOnButDidn: (machine: unknown, name: unknown, reason: unknown) =>
          `Chat started on ${machine}, but ${name} didn't upload: ${reason} Send again to retry in the same chat.`,
      },
      // mobile/src/features/conversations/promptCache.ts
      promptCache: {
        cacheExpiresIn: (minutes: unknown) => `Cache expires in ${minutes}`,
        thenTheNextMessageRe: (tokens: unknown) =>
          `Then the next message re-sends ${tokens} uncached. Compacting now is cheap.`,
        cacheExpiredAgo: (ago: unknown) => `Cache expired ${ago} ago`,
        cacheCold: 'Cache cold',
        theNextMessageReSends: (tokens: unknown) =>
          `The next message re-sends ${tokens} uncached, a compaction included. Compacting shrinks later messages.`,
        compactsByItselfLine: (minutes: unknown) => `Auto-compacts before prompt cache expires · expires in ${minutes}`,
      },
      // mobile/src/features/conversations/questionStepLogic.ts
      questionStepLogic: {
        submitAnswers: 'Submit answers',
        next: 'Next',
      },
      // mobile/src/features/conversations/QuoteViews.tsx
      quoteViews: {
        opensTheQuoteToEdit: 'Opens the quote to edit or remove it',
        quote: (n: unknown, quoteLabel: unknown) => `Quote ${n}: ${quoteLabel}`,
        quote2: (n: unknown) => `Quote ${n}`,
        quote3: 'Quote',
        commentOnQuote: (n: unknown) => `Comment on quote ${n}`,
        addACommentOptional: 'Add a comment (optional)',
        takeItOut: 'Take it out',
        goToSource: 'Go to source',
        done: 'Done',
        backToTheChat: 'Back to the chat',
        quoteFromThisReply: 'Quote from this reply',
        selectTheWordsToQuote: 'Select the words to quote.',
        theReply: 'The reply',
        quoteSelection: 'Quote selection',
        quoteTheWholeReply: 'Quote the whole reply',
        quoteWordsFromThisReply: 'Quote words from this reply in your next message',
      },
      // mobile/src/features/conversations/SentPhotoSquares.tsx
      sentPhotoSquares: {
        sentPictures: 'Sent pictures',
        sentPicture: 'Sent picture',
        loadingImage: 'Loading image',
        opensThePictureFullScreen: 'Opens the picture full screen.',
        showItsName: 'Show its name',
        onTheDesktop: (label: unknown) => `${label}, on the desktop`,
      },
      // mobile/src/features/conversations/ShownStepCards.tsx
      shownStepCards: {
        filesShown: 'Files shown in this chat',
        file: (path: unknown) => `File ${path}`,
        readOnly: 'Read only',
        opening: 'Opening…',
        empty: 'Empty file',
        lines: (from: unknown, to: unknown, total: unknown) => `Lines ${from}–${to} of ${total}`,
        pointedAt: (from: number, to: number) => (from === to ? `Line ${from}` : `Lines ${from}–${to}`),
        showLess: 'Show less',
        gone: 'This file is no longer on the desktop.',
        tooLarge: 'This file is too large to show here.',
        couldNotOpen: 'Could not open this file.',
        tryAgain: 'Try again',
        theDesktop: 'the desktop',
        editOnDesktop: (desktop: unknown) => `To edit it, open this chat in BuildDog on ${desktop}.`,
        plugin: (name: unknown) => `Plugin ${name}`,
        from: (source: unknown) => `From ${source}`,
        installOnDesktop: (desktop: unknown) =>
          `Install it in BuildDog on ${desktop}. A plugin is installed on the computer the chat runs on, not from a phone.`,
      },
      // mobile/src/features/conversations/snoozeLogic.ts
      snoozeLogic: {
        in1Hour: 'In 1 hour',
        in3Hours: 'In 3 hours',
        thisEvening: 'This evening',
        tomorrow: 'Tomorrow',
        nextWeek: 'Next week',
      },
      // mobile/src/features/conversations/subagentLogic.ts
      subagentLogic: {
        stopping: 'Stopping…',
        stopThisSubagent: 'Stop this subagent',
      },
      // mobile/src/features/conversations/ToolOutputPanel.tsx
      toolOutputPanel: {
        copyCommand: 'Copy command',
        copyOutput: 'Copy output',
        theFileIsEmpty: 'The file is empty.',
        theStepRecordedNoChange: 'The step recorded no change to show.',
        nothingCameBack: 'No output returned.',
        nothingToShow: 'Nothing to show.',
      },
      // mobile/src/features/conversations/usePhoneConversation.ts
      usePhoneConversation: {
        theDesktopDisconnectedCheckThe: "The desktop disconnected. Check the queue once it's back.",
        theDesktopDisconnectedCheckScheduled: "The desktop disconnected. Check scheduled messages once it's back.",
        theChatSServerRestarted: "The chat's server restarted and its agents stopped.",
        theChatSServerRestarted2: 'The desktop server restarted before your change was saved. Try again.',
        conversationClosed: 'Conversation closed.',
        conversationIsNotConnectedYet: 'Conversation is not connected yet.',
        reconnectBeforeUsingThisAction: 'Reconnect before using this action.',
      },
    },
    dictation: {
      // mobile/src/features/dictation/DictationButton.tsx
      dictationButton: {
        stopsListeningAndKeepsWhat: 'Stops listening and keeps what was heard.',
        dictateInsteadOfTyping: 'Dictate instead of typing.',
        stopDictating: 'Stop dictating',
        dictate: 'Dictate',
      },
    },
    diff: {
      // mobile/src/features/diff/useTurnDiff.ts
      useTurnDiff: {
        theDesktopCouldNotRead: "The desktop could not read this turn's changes.",
      },
    },
    fleet: {
      // mobile/src/features/fleet/DesktopRow.tsx
      desktopRow: {
        activeDesktop: ', active desktop',
        revokedByTheDesktopPair: 'Revoked by the desktop. Pair again to reconnect.',
        removeFromThisPhone: (desktopName: unknown) => `Remove ${desktopName} from this phone`,
        removeFromPhone: 'Remove from phone',
      },
      // mobile/src/features/fleet/fleetLogic.ts
      fleetLogic: {
        sessionExpired: 'Session expired',
        revokedThisDevice: 'Revoked this device',
      },
    },
    navigation: {
      // mobile/src/navigation/SessionDataProvider.tsx
      sessionDataProvider: {
        theDesktopDidNotAnswer: "The desktop didn't respond.",
        backlogUpdate: 'Backlog update',
        backlogItemUpdatedOnDesktop: 'Backlog item updated on desktop.',
      },
    },
    notices: {
      // mobile/src/features/notices/noticesLogic.ts
      noticesLogic: {
        needsApproval: (title: unknown) => `${title} needs approval`,
        askedAQuestion: (title: unknown) => `${title} asked a question`,
        finished: (title: unknown) => `${title} finished`,
      },
      // mobile/src/features/notices/NoticesScreen.tsx
      noticesScreen: {
        backToChats: 'Back to chats',
        notices: 'Notices',
        needsYou: (length: unknown) => `Needs you ${length}`,
        canWait: (length: unknown) => `Can wait ${length}`,
        open: 'Open',
        markAllRead: 'Mark all read',
        opensTheChatThatIs: 'Opens the chat that is waiting.',
        opensIt: 'Opens it.',
      },
    },
    pairing: {
      // mobile/src/features/pairing/pairingPayload.ts
      pairingPayload: {
        pasteThePairingLinkFrom: 'Paste the pairing link from BuildDog on your desktop.',
        thePairingLinkHasNo: 'The pairing link has no endpoint.',
        thePairingLinkHasNo2: 'The pairing link has no pairing code.',
        thePairingLinkSEndpoint: "The pairing link's endpoint isn't a valid host and port.",
      },
      // mobile/src/features/pairing/PairingScanner.tsx
      pairingScanner: {
        cameraAccess: 'Camera access',
        scansTheSquareInStudio: 'Camera access is used to scan the QR code in BuildDog → Settings → Remote.',
        allowCamera: 'Allow camera',
        openSettings: 'Open Settings',
        enterTheLinkInstead: 'Enter the link instead',
        pointAtTheSquareIn: 'Point at the QR code in BuildDog → Settings → Remote',
      },
      // mobile/src/features/pairing/PairingScreen.tsx
      pairingScreen: {
        pairThisPhone: 'Pair this phone',
        scanTheSquareInStudio:
          'Scan the QR code in BuildDog → Settings → Remote, or tap or paste a pairing link. Both devices need Tailscale.',
        pairingLink: 'Pairing link',
        sprintengineTailnetPair: 'sprintengine-tailnet://pair?…',
        scanStudioSCode: 'Scan the desktop’s code',
        pairing: 'Pairing…',
        pairPhone: 'Pair phone',
        cancel: 'Cancel',
        pairOverYourTailnet: 'Pair over your tailnet?',
        pairsDirectlyWithADesktop: "Pairs directly with a desktop on your tailnet. Confirm only if it's yours.",
        tailnetEndpoint: 'Tailnet endpoint',
        confirmDesktop: 'Confirm desktop',
      },
      // mobile/src/features/pairing/WelcomeScreen.tsx
      welcomeScreen: {
        sprintEngine: 'BuildDog',
        pairWithStudioOnA: 'Pair with BuildDog on a desktop in your tailnet.',
        pairWithADesktop: 'Pair with a desktop',
      },
    },
    projects: {
      // mobile/src/features/projects/ProjectControl.tsx
      projectControl: {
        on: (desktopName: unknown) => ` on ${desktopName}`,
        switchProjectCurrent: (projectName: unknown, value: unknown) =>
          `Switch project. Current: ${projectName}${value}`,
        opensTheProjectSwitcher: 'Opens the project switcher',
        desktop: (desktopName: unknown) => `, desktop: ${desktopName}`,
        project: (projectName: unknown, value: unknown) => `Project: ${projectName}${value}`,
        projects: 'Projects',
        noProjectsYetPullTo: 'No projects yet. Pull to refresh.',
        starred: 'Starred',
        allProjects: 'All projects',
        desktop2: 'Desktop',
        switchesTheWholeAppTo: 'Switches the whole app to this project',
        unstar: (name: unknown) => `Unstar ${name}`,
        star: (name: unknown) => `Star ${name}`,
      },
    },
    pullRequests: {
      // mobile/src/features/pullRequests/PullRequestFileScreen.tsx
      pullRequestFileScreen: {
        filesChanged: 'Files changed',
        loadingDiff: 'Loading diff',
        loadingDiff2: 'Loading diff…',
        tryAgain: 'Try again',
        loading: 'Loading…',
        showMore: 'Show more',
      },
      // mobile/src/features/pullRequests/PullRequestScreen.tsx
      pullRequestScreen: {
        thisDesktopIsNoLonger: 'This desktop is no longer paired with this phone.',
        theDesktop: 'the desktop',
        updateStudioOnToRead: (value: unknown) => `Update BuildDog on ${value} to read pull requests here.`,
        theDesktopDidNotAnswer: "The desktop didn't respond.",
        pullRequest: 'Pull request',
        back: 'Back',
        loadingPullRequest: 'Loading pull request',
        loadingPullRequest2: 'Loading pull request…',
        tryAgain: 'Try again',
        openOnGitHub: 'Open on GitHub',
        checks: 'Checks',
        checks2: (text: unknown) => `Checks: ${text}`,
        required: ', required',
        reviewsAndComments: 'Reviews and comments',
        filesChanged: 'Files changed',
        theDesktopCouldnTRead: "The desktop couldn't read this pull request's files.",
        thisPullRequestChangesNo: 'This pull request changes no files.',
        addedRemoved: (path: unknown, status: unknown, additions: unknown, deletions: unknown) =>
          `${path}, ${status}, ${additions} added, ${deletions} removed`,
        moreNotListedSeeEvery: ' more not listed. See every file on GitHub.',
      },
    },
    scheduled: {
      // mobile/src/features/scheduled/schedulePage.ts
      schedulePage: {
        sendThisMessageLater: 'Send this message later',
        startThisChatLater: 'Start this chat later',
        custom: 'Custom…',
        dontSchedule: "Don't schedule",
        back: 'Back',
      },
      // mobile/src/features/scheduled/schedulePick.ts
      schedulePick: {
        noSuchDateSoIt: "Invalid date — this schedule won't run",
        thatTimeHasPassed: 'That time has passed',
      },
      // mobile/src/features/scheduled/ScheduleSheet.tsx
      scheduleSheet: {
        once: 'Once',
        daily: 'Daily',
        weekly: 'Weekly',
        monthly: 'Monthly',
        cron: 'Cron',
        schedule: 'Schedule',
        done: 'Done',
        howOften: 'How often',
        on: 'On',
        daysOfTheWeek: 'Days of the week',
        onDay: 'On day',
        daysOfTheMonth: 'Days of the month',
        at: 'At',
        time: '+ Time',
        whatThisScheduleDoes: 'What this schedule does',
        next: 'Next ',
        theLastValidScheduleStays: 'The last valid schedule stays until this one is valid.',
        quickTimes: 'Quick times',
        theDayBefore: 'The day before',
        theDayAfter: 'The day after',
        whenItSends: 'When it sends',
        thatTimeHasPassedPick: 'That time has passed — pick one ahead.',
        sendAt: 'Send at',
        sends: (words: unknown) => `Sends ${words}`,
        donTScheduleSendAs: "Don't schedule, send as usual",
        scheduleNext: (words: unknown, value: unknown) => `Schedule: ${words}, next ${value}`,
        schedule2: (message: unknown) => `Schedule: ${message}`,
        stopScheduling: 'Stop scheduling',
        changeWhenItRuns: 'Change when it runs.',
        timeOfDay: 'Time of day',
        remove: (clock: unknown, meridiem: unknown) => `Remove ${clock} ${meridiem}`,
        cronSchedule: 'Cron schedule',
        yourTime: 'Your time · ',
      },
      // mobile/src/features/scheduled/ScheduledAgentsScreen.tsx
      scheduledAgentsScreen: {
        backToSettings: 'Back to settings',
        scheduled: 'Scheduled',
        newScheduledAgent: 'New scheduled agent',
        readingTheDesktopsScheduledAgents: "Reading the desktops' scheduled agents",
        noScheduledAgentsYetEach: 'No scheduled agents yet.',
        runNowPauseResumeOr: 'Run now, pause, resume or close it.',
        in: (title: unknown, projectName: unknown, scheduleStatusLine: unknown) =>
          `${title}, in ${projectName}. ${scheduleStatusLine}.`,
        scheduledAgent: 'Scheduled agent',
        runNow: 'Run now',
        resumeSchedule: 'Resume schedule',
        pauseSchedule: 'Pause schedule',
        closeSchedule: 'Close schedule',
        closeScheduleKeepsChats: 'This stops the schedule for good. The chats it started are kept.',
      },
      // mobile/src/features/scheduled/sendTime.ts
      sendTime: {
        in1Hour: 'In 1 hour',
        in3Hours: 'In 3 hours',
        in5Hours: 'In 5 hours',
        tomorrow9AM: 'Tomorrow 9 AM',
        in30Minutes: 'In 30 minutes',
        thisEvening: 'This evening',
        tomorrowMorning: 'Tomorrow morning',
        mondayMorning: 'Monday morning',
      },
    },
    session: {
      // mobile/src/features/session/SessionStatusScreen.tsx
      sessionStatusScreen: {
        desktopConnected: 'Desktop connected',
        continue: 'Continue',
        reconnectDesktop: 'Reconnect desktop',
        pairAgainToKeepDriving: 'Pair again to keep driving it from this phone.',
        pairAgain: 'Pair again',
        sessionExpiredPairAgainTo: 'Session expired. Pair again to refresh it.',
        pairDesktop: 'Pair desktop',
        theDesktopRevokedThisPhone: 'The desktop revoked this phone. Pair again.',
        switchDesktop: 'Switch desktop',
        connectionDetails: 'Connection details',
        removePairing: 'Remove pairing',
      },
    },
    settings: {
      // mobile/src/features/settings/AppearanceScreen.tsx
      appearanceScreen: {
        backToSettings: 'Back to settings',
        appearance: 'Appearance',
        useAppearance: (value: unknown) => `Use ${value} appearance`,
        agents: 'Agents',
        agentCharacters: 'Agent characters',
        couldnTSaveThisChoice: "Couldn't save this choice; it lasts until you close the app.",
      },
      // mobile/src/features/settings/ChatGroupingScreen.tsx
      chatGroupingScreen: {
        backToSettings: 'Back to settings',
        groupChats: 'Group chats',
      },
      // mobile/src/features/settings/DesktopBrowserTabs.tsx
      desktopBrowserTabs: {
        browserTabs: 'Browser tabs on this desktop',
        none: 'No browser tabs are open.',
        playingSound: 'Playing sound',
        onScreen: 'On screen',
        openFor: (duration: unknown) => `open ${duration}`,
        close: (name: unknown) => `Close ${name}`,
        couldNotClose: 'The desktop did not close that tab.',
      },
      // mobile/src/features/settings/DesktopDetailScreen.tsx
      desktopDetailScreen: {
        backToDesktops: 'Back to desktops',
        desktop: 'Desktop',
        thisDesktopIsNoLonger: 'This desktop is no longer paired with the phone.',
        tailnet: ' · tailnet',
        nameOnThisPhone: 'Name on this phone',
        onlyThisPhoneSeesThis: 'Only this phone sees this name.',
        desktopName: 'Desktop name',
        endpoint: 'Endpoint',
        thisPhone: 'This phone',
        lastSeen: 'Last seen',
        protocol: 'Protocol',
        transport: 'Transport',
        storage: 'Storage',
        useThisDesktop: 'Use this desktop',
        pairAnotherDesktop: 'Pair another desktop',
        forgetThisDesktop: 'Forget this desktop',
        removesThisDesktopFromThis:
          'This removes the desktop from this phone only. To end the pairing on the desktop too, revoke this phone there.',
      },
      // mobile/src/features/settings/DesktopsScreen.tsx
      desktopsScreen: {
        backToSettings: 'Back to settings',
        pairedDesktops: 'Paired desktops',
        noDesktopsArePairedWith: 'No desktops are paired with this phone.',
        pairAnotherDesktop: 'Pair another desktop',
        pairADesktop: 'Pair a desktop',
      },
      // mobile/src/features/settings/SettingsScreen.tsx
      settingsScreen: {
        back: 'Back',
        settings: 'Settings',
        desktops: 'Desktops',
        endpointsThisPhoneSId: "Endpoints, this phone's id, and pairing.",
        pairedDesktops: 'Paired desktops',
        devServersADesktopPublishes: 'Dev servers a desktop publishes on your tailnet.',
        web: 'Web',
        agentsDesktopsRunOnA: 'Agents desktops run on a schedule',
        scheduledAgents: 'Scheduled agents',
        boardsAgentsDrewOnDesktop: 'Boards agents drew on desktop Canvases',
        canvases: 'Canvases',
        general: 'General',
        appearance: 'Appearance',
        newestFirstByProjectOr: 'Newest first, by project, or by date.',
        groupChats: (value: unknown) => `Group chats: ${value}`,
        groupChats2: 'Group chats',
        steerWhileAnAgentWorks: 'Steer while an agent works',
        steerOn:
          'A message you send while the agent works goes into its current turn. Long-press send to queue it instead.',
        steerOff:
          'A message you send while the agent works waits until the turn ends. Long-press send to steer it in now.',
      },
    },
    updates: {
      // mobile/src/features/updates/apkUpdateLogic.ts
      apkUpdateLogic: {
        couldnTDownloadTheUpdate: "Couldn't download the update",
        thePhoneLooksOfflineTry: 'The phone looks offline. Try again once connected.',
        theDownloadStoppedEarlyTry: 'The download stopped early. Try again.',
        theUpdateDidnTMatch: "The update didn't match its checksum",
        theDownloadWasDamagedOr: 'The download was damaged or altered, so it was deleted. Try again.',
        theUpdateWasnTThe: "The update wasn't the build it said it was",
        deletedWithoutOpeningItTry: 'Deleted without opening it. Try again later.',
        theUpdateIsnTSigned: "The update isn't signed by BuildDog",
        itWasDeletedWithoutBeing: 'It was deleted without being opened.',
        notEnoughSpaceToInstall: 'Not enough space to install',
        freeSomeStorageOnThe: 'Free some storage on the phone, then try again.',
        thisPhoneAlreadyHasA: 'This phone already has a newer build',
        nothingWasInstalled: 'Nothing was installed.',
        androidDidnTInstallThe: "Android didn't install the update",
        tryAgainFromTheUpdate: 'Try again from the update button.',
        download: (name: unknown) => `Download ${name}`,
        downloadingTheUpdate: (percent: unknown) => `Downloading the update (${percent}%)`,
        checkingTheUpdate: 'Checking the update',
        install: (name: unknown) => `Install ${name}`,
        openingTheInstaller: 'Opening the installer',
        oneTimeReinstallNeeded: 'One-time reinstall needed',
      },
    },
    web: {
      // mobile/src/features/web/webTargetsLogic.ts
      webTargetsLogic: {
        localhost: (localPort: unknown) => `localhost:${localPort}`,
      },
      // mobile/src/features/web/WebTargetsScreen.tsx
      webTargetsScreen: {
        backToSettings: 'Back to settings',
        web: 'Web',
        noWebPagesSharedYet:
          "No web pages shared yet. Share a dev server from a desktop's browser tab and it shows here.",
        openOnInYourBrowser: (label: unknown, shortMachineName: unknown) =>
          `Open ${label} on ${shortMachineName} in your browser`,
      },
    },
  },
  remote: {
    // src/renderer/src/components/remote/MachineRow.tsx
    machineRow: {
      live: 'Live',
      thisDevice: 'This device',
      revoke: 'Revoke',
      pair: 'Pair',
      scopesGrantedTo: (name: unknown) => `Scopes granted to ${name}`,
      grantedScopes: 'Granted scopes',
      notGranted: 'Not granted',
      grant: 'Grant',
      whatYouCanDoThere: 'What you can do there',
    },
    // src/renderer/src/components/remote/OutboundPairRequestCard.tsx
    outboundPairRequestCard: {
      couldNotStopWaiting: 'Could not stop waiting',
      waiting: 'Waiting',
      waitingFor: 'Waiting for ',
      pairingCodeTypeItThere: 'Pairing code: type it on that machine',
      code: (comparisonCode: unknown) => `Code ${comparisonCode}`,
      allowingItAlsoLets: 'Allowing it also lets ',
      driveThisDevice: ' drive this device.',
      didNotRespondInTime: (machineName: unknown) =>
        `${machineName} didn't respond in time. Try again when someone is at that machine.`,
      typeCodeOnMachine: (machineName: unknown) => `Type this code on ${machineName} to allow it.`,
    },
    // src/renderer/src/components/remote/pairRouteModel.ts
    pairRouteModel: {
      asleep: 'Asleep',
      studioNotReachable: "BuildDog isn't reachable — turn on Remote on that machine",
    },
    // src/renderer/src/components/remote/PairDeviceModal.tsx
    pairDeviceModal: {
      aPhoneOrAnotherDevice: 'A phone or another device — make a link',
      pairADevice: 'Pair a device',
      pairWith: 'Pair with',
      cancel: 'Cancel',
    },
    // src/renderer/src/components/remote/pairRequestAnswer.ts
    pairRequestAnswer: {
      couldNotApproveThePair: 'Could not approve the pair request',
      couldNotDeclineThePair: 'Could not decline the pair request',
    },
    // src/renderer/src/components/remote/PairRequestCard.tsx
    pairRequestCard: {
      signInRequest: 'Sign-in request',
      pairRequest: 'Pair request',
      accessGoesTo: 'Access goes to',
      callsItself: 'Calls itself',
      onlyAllowASignIn: 'Only allow a sign-in you just started. It lasts 30 days.',
      enterTheCodeShownOn: 'Enter the code shown on ',
      codeShownOn: (codeSource: unknown) => `Code shown on ${codeSource}`,
    },
    // src/renderer/src/components/remote/PairRequestToastAccept.tsx
    pairRequestToastAccept: {
      codeShownOn: (codeSource: unknown) => `Code shown on ${codeSource}`,
    },
    // src/renderer/src/components/remote/ScopePicker.tsx
    scopePicker: {
      readOnly: 'Read only',
      standard: 'Standard',
      permissions: 'Permissions',
      permissionPreset: 'Permission preset',
    },
    // src/renderer/src/components/remote/scopePickerModel.ts
    scopePickerModel: {
      viewWorkspaces: 'View workspaces',
      workspacesAgentsBranchesAndFiles: 'Workspaces, agents, branches and files.',
      operateWorkspaces: 'Operate workspaces',
      launchAgentsAndOpenWorkspaces: 'Launch agents and open workspaces.',
      viewBacklog: 'View backlog',
      itemsEpicsAndTriage: 'Items, epics and triage.',
      operateBacklog: 'Operate backlog',
      editAssignAndSetStatus: 'Edit, assign and set status.',
      viewConversations: 'View conversations',
      readChatTranscriptsToolDetails: 'Read chat transcripts, tool details and diffs.',
      operateConversations: 'Operate conversations',
      sendMessagesStopTurnsAnswer: 'Send messages, stop turns, answer approvals and questions.',
    },
  },
  settings: {
    // src/renderer/src/components/settings/addThirdPartyModuleFromFolder.ts
    addThirdPartyModuleFromFolder: {
      canTInstallExtensionsIn: "Can't install extensions in this build.",
      couldnTInstallTheExtension: "Couldn't install the extension.",
      cannotLoadDevelopmentFolders: 'This copy of BuildDog cannot load development folders.',
    },
    // src/renderer/src/components/settings/AgentBrowserSettings.tsx
    agentBrowserSettings: {
      builtInBrowser: 'Built-in browser',
      letAgentsUseTheBuilt: 'Let agents use the built-in browser',
      agentsCanOpenReadAnd: 'Agents that are already running pick up this change in their next session.',
      showThePageWhileAn: 'Show the page while an agent uses it',
      closeUnusedTabs: 'Close tabs left unused',
      closeUnusedTabsAfter: 'Close browser tabs left unused after',
      afterHours: (hours: number) =>
        hours % 24 === 0
          ? hours === 24
            ? 'After 1 day'
            : hours === 168
              ? 'After 1 week'
              : `After ${hours / 24} days`
          : `After ${hours} hours`,
      never: 'Never',
    },
    // src/renderer/src/components/settings/AgentClisSection.tsx
    agentClisSection: {
      machine: 'Machine',
      loadingAgentCLIs: 'Loading agent CLIs…',
      thePluginRegistryCouldNot: 'The plugin registry could not be loaded.',
      retry: 'Retry',
      noAgentPluginsAreInstalled: 'No agent plugins are installed.',
      refresh: 'Refresh',
      agentCLIs: 'Agent CLIs',
      agentCLIsOn: (label: unknown) => `Agent CLIs on ${label}`,
      install: 'Install',
      updateAvailable: (displayName: unknown, latestVersion: unknown) =>
        `${displayName} — update available: ${latestVersion}`,
      update: 'Update now',
      howToUpdate: 'How to update',
      updateAvailableChip: (latestVersion: unknown) => `Update available · ${latestVersion}`,
      commandOverride: 'Command override',
      commandOverrideOn: (displayName: unknown, label: unknown) => `${displayName} command override on ${label}`,
      commandOverride2: (displayName: unknown) => `${displayName} command override`,
      aPIKeyIsSaved: (displayName: unknown) => `${displayName} API key is saved`,
      aPIKey: ' API key',
      pasteAPIKey: 'Paste API key',
      setByAnEnvironmentVariable: 'Set by an environment variable. Change it there.',
      keptUntilTheAppQuits: 'BuildDog keeps this key only until you quit the app.',
    },
    // src/renderer/src/components/settings/CliUpdatePanel.tsx
    cliUpdatePanel: {
      updating: (displayName: unknown) => `Updating ${displayName}…`,
      progress: (displayName: unknown) => `${displayName} update progress`,
      starting: 'Starting…',
      updateOutput: (displayName: unknown) => `${displayName} update output`,
      retry: 'Retry',
      copyCommand: (displayName: unknown) => `Copy the command that updates ${displayName}`,
      runItYourselfTitle: (displayName: unknown) => `Update ${displayName} yourself`,
      stillOutOfDate: (displayName: unknown) => `${displayName} is still out of date`,
      didNotUpdate: (displayName: unknown) => `${displayName} did not update`,
      didNotFinish: 'The update did not finish.',
      commandStopped: 'The update command stopped with an error. Show details has what it printed.',
      alreadyUpToDate: (displayName: unknown, version: unknown) =>
        version ? `${displayName} is already up to date (${version}).` : `${displayName} is already up to date.`,
      cannotRunIt: (displayName: unknown, latest: unknown) =>
        `${latest} is out. BuildDog cannot update this copy of ${displayName}; run this yourself:`,
      orRunItYourself: 'Or run this yourself:',
    },
    // src/renderer/src/components/settings/AgentNotificationsSetting.tsx
    agentNotificationsSetting: {
      off: 'Off',
      banner: 'Banner',
      bannerAndSound: 'Banner and sound',
      notifyWhenAChatFinishes: 'Notify when a chat finishes or needs you',
    },
    // src/renderer/src/components/settings/AppThemePicker.tsx
    appThemePicker: {
      theme: 'Theme',
    },
    // src/renderer/src/components/settings/AppVersionRow.tsx
    appVersionRow: {
      sprintEngineStudio: 'BuildDog ',
      releaseNotes: 'Release notes',
      downloadSprintEngineStudio: (next: unknown) => `Download BuildDog ${next}`,
      downloadTheUpdate: 'Download the update',
      download: 'Download',
      retryCheck: 'Retry check',
      checkForUpdates: 'Check for updates',
      retryTheUpdateCheck: 'Retry the update check',
      downloadingSprintEngineStudio: (next: unknown) => `Downloading BuildDog ${next}`,
      downloadingTheUpdate: 'Downloading the update',
    },
    // src/renderer/src/components/settings/ArtifactsSettingsTab.tsx
    artifactsSettingsTab: {
      off: 'Off',
      gitHubPages: 'GitHub Pages',
      cloudflarePages: 'Cloudflare Pages',
      artifacts: 'Artifacts',
      setUpArtifactsInThe: 'Set up artifacts in the desktop app on the publishing machine.',
      host: 'Host',
      whereArtifactsAreHosted: 'Where artifacts are hosted',
      saved: 'Saved.',
      theGalleryIsAt: 'The gallery is at',
      repository: 'Repository',
      theSiteIsPublicEven:
        'Anyone can open the site, even when the repository is private, unless GitHub Enterprise Cloud limits it. Private repositories need a paid plan.',
      aPIToken: 'API token',
      needsCloudflarePagesEditPermission: 'The token needs the Cloudflare Pages Edit permission.',
      keptForThisSession: 'Secure storage is unavailable, so BuildDog keeps the token for this session only.',
      createAToken: 'Create a token',
      pagesEditToken: 'Pages Edit token',
      cancel: 'Cancel',
      saved2: 'Saved',
      replace: 'Replace',
      account: 'Account',
      cloudflareAccount: 'Cloudflare account',
      chooseAnAccount: 'Choose an account',
      project: 'Project',
      sourceRepository: 'Source repository',
      gitGithubComAcmeArtifacts: 'git@github.com:acme/artifacts.git',
      studioKeepsTheSiteSource:
        'BuildDog keeps the site’s source and history in this repository. Without one, the source stays on this computer.',
      theSiteIsPublicTo:
        'The site is public. To require sign-in, add a self-hosted app in Zero Trust ▸ Access ▸ Applications for',
      pagesDev: '.pages.dev',
      andAnyCustomDomainThat: ' (and any custom domain) that allows your email.',
      whatTheSetUpFound: 'What the set-up found',
      steps: 'Steps',
    },
    // src/renderer/src/components/settings/AutomationServerSettings.tsx
    automationServerSettings: {
      automation: 'Automation',
      bridgeCommand: 'Bridge command',
      copyTheBridgeCommand: 'Copy the bridge command',
    },
    // src/renderer/src/components/settings/BrowseStorefront.tsx
    browseStorefront: {
      theInstallCouldNotBe: 'The install could not be completed.',
      updateAndRestartToInstall: 'Update and restart to install extensions.',
      couldNotVerifyThisExtension: 'Could not verify this extension.',
      provides: 'Provides',
      openAWorkspaceToInstall: 'Open a workspace to install this extension.',
      addsItsSkillsToThis: 'Its slash commands work only in Claude Code.',
      viewSource: 'View source',
      cancel: 'Cancel',
      skills: 'Skills · ',
      unsigned: 'Unsigned',
      verified: 'Verified',
      community: 'Community',
    },
    // src/renderer/src/components/settings/BrowsersSettings.tsx
    browsersSettings: {
      removeThisBrowser: 'Remove this browser?',
      remove: (name: unknown) => `Remove ${name}?`,
      disconnectsThisBrowserNowPair: 'Disconnects this browser now. Pair it again to reconnect.',
      disconnectsItNowPairIt: 'Disconnects it now. Pair it again to reconnect.',
      remove2: 'Remove',
      browsers: 'Browsers',
      asksToPair: (name: unknown) => `${name} asks to pair`,
      theCodeShows: (name: unknown) => `The code ${name} shows`,
      letIn: 'Allow',
      decline: 'Decline',
      thisBrowser: (name: unknown) => `${name} (this browser)`,
      pairAnotherBrowser: 'Pair another browser',
    },
    // src/renderer/src/components/settings/ChatAppearanceRows.tsx
    chatAppearanceRows: {
      chatTextContrast: 'Chat text contrast',
      resetTo: (DEFAULT_CHAT_CONTRAST: unknown) => `Reset to ${DEFAULT_CHAT_CONTRAST}%`,
      resetChatTextContrastTo: (DEFAULT_CHAT_CONTRAST: unknown) =>
        `Reset chat text contrast to ${DEFAULT_CHAT_CONTRAST}%`,
      chatWidth: 'Chat width',
      comfortable: 'Comfortable',
      wide: 'Wide',
      full: 'Full',
      clock: 'Clock',
      system: 'System',
      n12Hour: '12-hour',
      n24Hour: '24-hour',
      showReplies: 'Show replies',
      asTheyReWritten: 'As they’re written',
      aParagraphAtATime: 'A paragraph at a time',
    },
    // src/renderer/src/components/settings/CliInstallControl.tsx
    cliInstallControl: {
      detected: (displayName: unknown) => `${displayName} detected`,
      notFound: (displayName: unknown) => `${displayName} not found`,
      reCheck: 'Re-check',
      install: 'Install',
      loading: ' Loading…',
      noInstallerForThisPlatform: 'No installer for this platform. Install',
      yourselfThenSetItsPath: ' yourself, then set its path',
      installMethod: (displayName: unknown) => `${displayName} install method`,
      cancel: 'Cancel',
      willRun: 'Will run:',
    },
    // src/renderer/src/components/settings/CliModelList.tsx
    cliModelList: {
      modelsFor: (name: unknown) => `Models for ${name}`,
      models: 'Models',
      models2: (name: unknown) => `${name} models`,
      newChats: 'New chats',
      modelCount: (count: number) => (count === 1 ? '1 model' : `${count} models`),
      favouriteCount: (count: number) => (count === 1 ? '1 favourite' : `${count} favourites`),
      hiddenCount: (count: number) => `${count} hidden`,
      needUpdateCount: (count: number) => (count === 1 ? '1 needs an update' : `${count} need an update`),
      refresh: 'Refresh',
      refreshing: 'Refreshing…',
      filter: 'Filter',
      filterModels: (name: unknown) => `Filter ${name} models`,
      customModel: '+ Custom model',
      addAModelIdFor: (name: unknown) => `Add a model id for ${name}`,
      editModelId: (id: unknown) => `New id for ${id}`,
      typeAModelId: 'Type a model id',
      add: 'Add',
      save: 'Save',
      cancel: 'Cancel',
      favourites: 'Favourites',
      all: 'All',
      hiddenFromPicker: 'Hidden from picker',
      needsAnUpdate: (name: unknown) => `Needs a newer ${name}`,
      noModels: 'No models on the list.',
      noModelsYetAddOne: 'No models on the list yet. Add a custom model id to offer one.',
      noModelMatches: (filter: unknown) => `No model matches “${filter}”.`,
      star: (name: unknown) => `Add ${name} to favourites`,
      unstar: (name: unknown) => `Remove ${name} from favourites`,
      reasoning: 'Reasoning',
      custom: 'custom',
      edit: 'Edit',
      editModel: (id: unknown) => `Edit ${id}`,
      removeCustomModel: 'Remove this custom model',
      removeFromModels: (id: unknown, name: unknown) => `Remove ${id} from ${name} models`,
      showInPicker: (name: unknown) => `Show ${name} in the model picker`,
      needsVersion: (version: unknown) => `Needs v${String(version).replace(/^v/, '')}`,
      update: 'Update',
      updateFor: (name: unknown, id: unknown) => `Update ${name} to use ${id}`,
      newChatsUseDefault: (name: unknown) => `New ${name} chats will now use ${name}'s own default model.`,
    },
    // src/renderer/src/components/settings/ContainerMachinesSection.tsx
    containerMachinesSection: {
      runsOn: 'Runs on',
      whereTheContainerRuns: 'Where the container runs',
      addAnSSHMachineWith: 'Add an SSH machine with Docker first.',
      // Docker on the host in one word beside where it runs; the full sentence is its tooltip.
      dockerWord: {
        colima: 'Colima',
        docker: 'Docker',
        stopped: 'Stopped',
        'not-running': 'Not running',
        missing: 'No Docker',
        unreachable: "Can't reach",
      } as Record<'colima' | 'docker' | 'stopped' | 'not-running' | 'missing' | 'unreachable', string>,
      startingColima: 'Starting Colima',
      lookingForDocker: 'Looking for Docker',
      startColima: 'Start Colima',
      name: 'Name',
      clone: 'Clone',
      ownerRepoOrAddress: 'owner/repo or a git address',
      giveItAName: 'Give it a name first',
      makeContainer: 'Make container',
      makingTheContainer: 'Making the container',
      studioCouldNotLookInside: "Couldn't check this container for unsaved work: ",
      deletingItRemovesItsRepositories: 'Deleting it removes its repositories and everything else in it.',
      onNoRemote: ' on no remote',
      changedAndNotCommitted: ' changed and not committed',
      onADetachedHEADOn: ' on a detached HEAD, on no branch or remote',
      thisExistsOnlyInThe: 'These changes exist only in the container and will be deleted:',
      inItsRepositoriesInThe:
        'No unpushed commits, uncommitted changes or stashes found in its repositories (up to three folders deep in its home, outside hidden folders) or their worktrees. Deleting it removes everything else inside.',
      whatStaysIsOnThis:
        "What stays is on this machine's logins volume, which every container here shares: each agent's sign-in, history, sessions and settings, and git's and the GitHub CLI's configuration.",
      delete: (label: unknown) => `Delete ${label}?`,
      deleteContainer: 'Delete container',
      forgetOnlySRecord: (label: unknown) => `Forget only ${label}'s record?`,
      forgettingItsRecordLeavesWhatever: (message: unknown) =>
        `${message} Forgetting its record leaves whatever Docker has untouched, and BuildDog stops listing it.`,
      forgetItsRecord: 'Forget its record',
      rebuild: (label: unknown) => `Rebuild ${label}?`,
      studioCouldNotAskIts: 'BuildDog could not ask its server whether a chat is running in it.',
      n1ChatIs: '1 chat is',
      chatsAre: (running: unknown) => `${running} chats are`,
      runningInItNowAnd: (value: unknown) => `${value} currently running and will stop during rebuild.`,
      noChatIsRunningIn: 'No chat is running in it.',
      itsRepositoriesWorktreesStudioS: (value: unknown) =>
        `${value} Repositories, worktrees, BuildDog's server, and logins are kept. Packages installed outside the home directory will be removed.`,
      rebuild2: 'Rebuild',
      dockerName: 'Docker name',
      image: 'Image',
      signIn: 'Sign in',
      gitHub: 'GitHub',
      studioServer: 'BuildDog server',
      cloneARepository: 'Clone a repository',
      diagnostics: 'Diagnostics',
    },
    // src/renderer/src/components/settings/ConversationApprovalSettings.tsx
    conversationApprovalSettings: {
      rememberedChatPermissions: 'Remembered chat permissions',
      retry: 'Retry',
      loadingChatPermissions: 'Loading chat permissions',
      revoke: (label: unknown) => `Revoke ${label}`,
      noRememberedPermissions: 'No remembered permissions.',
      on: 'On ',
      revokeOn: (label: unknown, machineName: unknown) => `Revoke ${label} on ${machineName}`,
    },
    // src/renderer/src/components/settings/ConversationImportSettings.tsx
    conversationImportSettings: {
      importConversations: 'Import conversations',
      chooseSessions: 'Choose sessions…',
      picksSessionsFromTheLast: 'Only sessions from the last 30 days are listed.',
      close: 'Close',
      cancel: 'Cancel',
    },
    // src/renderer/src/components/settings/DesignSystemSettings.tsx
    designSystemSettings: {
      detachThisDesignSystem: 'Detach this design system?',
      deletesDesignSystemTheOnly:
        'Deletes design-system/, the only source of this bundle. Agents here stop following it.',
      deletesDesignSystemAndAny: 'Deletes design-system/ and any local edits. Agents here stop following it.',
      detach: 'Detach',
      replaceTheAttachedDesignSystem: 'Replace the attached design system?',
      deletesDesignSystemAndAny2: 'Deletes design-system/ and any local edits, then you pick a replacement.',
      removeAndChoose: 'Remove and choose',
      updateToV: (version: unknown) => `Update to v${version}?`,
      replacesDesignSystemWithThe: 'Replaces design-system/ with the library release. Local edits are lost.',
      update: 'Update',
      openAWorkspaceFirst: 'Open a workspace first.',
      dS: 'DS',
      replace: 'Replace',
      designSystemIsnTA: "design-system/ isn't a readable bundle",
      noDesignSystemAttached: 'No design system attached.',
      attach: 'Attach',
      cancel: 'Cancel',
    },
    // src/renderer/src/components/settings/extensionContributions.ts
    extensionContributions: {
      skill: (id: unknown) => `Skill “${id}”`,
      ignoredKeys: (keys: unknown) => `Ignored in its SKILL.md, so agents are not handed it: ${keys}`,
      hostedMcpServer: (name: unknown) => `MCP server ${name}, hosted`,
      localMcpServer: (name: unknown) => `MCP server ${name}, run on this computer`,
      provider: (name: unknown) => `Model provider ${name}`,
      runs: (commandLine: unknown) => `Runs ${commandLine}`,
      withEnvironment: (variables: unknown) => `With ${variables}`,
      reaches: (url: unknown) => `Reaches ${url}`,
      keySentTo: (origin: unknown) => `Your key for it is sent to ${origin} only`,
      noKey: (origin: unknown) => `Calls ${origin}, with no key`,
      extensionPathMeans: (token: unknown) => `${token} is the extension’s own folder`,
      door: (label: unknown) => `${label} view`,
      door2: (value: unknown) => `${value} view`,
      workspace: (label: unknown) => `${label} workspace`,
      settings: (label: unknown) => `${label} settings`,
      panel: (title: unknown) => `${title} panel`,
    },
    // src/renderer/src/components/settings/ExtensionRow.tsx
    extensionRow: {
      adds: 'Adds',
      takesOver: 'Takes over',
      runsInPlaceOf: (command: unknown, builtIn: unknown) => `${command} runs in place of ${builtIn}`,
      letItTakeOver: 'Let it take over BuildDog’s actions',
      hooks: 'Hooks',
      hooksThisComputerOnly: 'Applies to chats on this computer only, not to chats in WSL or on SSH machines',
      forAgents: 'For your agents and chats',
      access: 'Access',
      needsCare: 'Needs care',
      also: 'Also',
      about: 'About',
      details: (name: unknown) => `${name} details`,
      moreFor: (name: unknown) => `More for ${name}`,
      more: 'More',
      review: (name: unknown) => `Review ${name}`,
      review2: 'Review',
      enable: (name: unknown) => `Enable ${name}`,
      canTBeApproved: 'Can’t be approved',
    },
    // src/renderer/src/components/settings/extensionsInstalled.ts
    extensionsInstalled: {
      listingNeedsANewerApp: (value: unknown) => `${value} listing needs a newer app. Update and restart.`,
      couldnTLoadModuleFolder: (count: unknown, value: unknown) => `Couldn't load ${count} extension folder${value}.`,
    },
    // src/renderer/src/components/settings/extensionsModel.ts
    extensionsModel: {
      itsMainEntryFailedAt: 'Extension failed to start on the last launch.',
      itsWindowCodeCouldNot: "Could not load the extension's UI code.",
      blockedThisVersion: (reason: unknown, advisory: unknown) =>
        `BuildDog turned this off because it blocked this version. ${reason}${advisory}`,
      blockedVersionOf: (moduleId: unknown, reason: unknown) =>
        `BuildDog blocked this version of "${moduleId}": ${reason}`,
    },
    // src/renderer/src/components/settings/FollowUpBehaviorSetting.tsx
    followUpBehaviorSetting: {
      whenISendWhileAn: 'When I send while an agent is working',
      queue: 'Queue',
      steer: 'Steer',
      queueSendsYourMessage: (chord: string) =>
        `Queue sends your message when the agent's turn ends. Steer gives it to the agent while it works. ${chord} does the other for one message.`,
    },
    // src/renderer/src/components/settings/FontAppearanceRows.tsx
    fontAppearanceRows: {
      interfaceFont: 'Interface font',
      codeFont: 'Code font',
    },
    // src/renderer/src/components/settings/FontFamilyPicker.tsx
    fontFamilyPicker: {
      isnTInstalled: (family: unknown) => `“${family}” isn’t installed`,
      keptTheCurrentFontCheck: 'Kept the current font. Check the name or install it.',
      isnTMonospace: (family: unknown) => `“${family}” isn’t monospace`,
      codeAndTheTerminalNeed: 'Code and the terminal need a fixed-width font. Kept the current one.',
      default: ' (default)',
      default2: 'Default',
      search: (toLocaleLowerCase: unknown) => `Search ${toLocaleLowerCase}`,
      typeAFontSName: 'Type a font’s name…',
      searchFonts: 'Search fonts…',
      couldnTListFontsType: 'Couldn’t list fonts. Type an installed font’s name.',
      readingInstalledFonts: 'Reading installed fonts…',
      noFontsMatch: 'No fonts match.',
    },
    // src/renderer/src/components/settings/installFlow.ts
    installFlow: {
      canTApproveThisExtension: 'Can’t approve this extension right now.',
      theInstallCouldNotBe: 'The install could not be completed.',
      install: 'Install',
      verifying: 'Verifying…',
      trustAndInstall: 'Trust and install',
      installing: 'Installing…',
      tryAgain: 'Try again',
    },
    // src/renderer/src/components/settings/KeepAwakeSetting.tsx
    keepAwakeSetting: {
      keepTheComputerAwakeWhile: 'Keep the computer awake while agents work',
    },
    // src/renderer/src/components/settings/KeyboardShortcutsTab.tsx
    keyboardShortcutsTab: {
      resetAllShortcuts: 'Reset all shortcuts?',
      allShortcutsReturnToTheir: 'All shortcuts return to their defaults. This can’t be undone.',
      resetAll: 'Reset all',
      shortcuts: 'Shortcuts',
      searchShortcutsByCommandCategory: 'Search shortcuts by command, category, or key',
      search: 'Search',
      resetAllChanged: (customizedCount: unknown) => `Reset all (${customizedCount} changed)`,
      nothingToReset: 'Nothing to reset',
      resetAllKeyboardShortcutsTo: 'Reset all keyboard shortcuts to defaults',
      noCommandsMatch: 'No commands match “',
      resetTo: (defaultRendered: unknown) => `Reset to ${defaultRendered}`,
      resetToDefault: 'Reset to default',
      resetTheShortcutToDefault: (title: unknown) => `Reset the ${title} shortcut to default`,
      removeShortcut: 'Remove shortcut',
      removeTheShortcut: (title: unknown) => `Remove the ${title} shortcut`,
      recordingShortcutEscapeToCancel: (title: unknown) => `Recording ${title} shortcut. Escape to cancel`,
      changeTheShortcut: (title: unknown) => `Change the ${title} shortcut`,
      addAShortcutFor: (title: unknown) => `Add a shortcut for ${title}`,
      pressKeys: 'Press keys…',
      addShortcut: 'Add shortcut',
    },
    // src/renderer/src/components/settings/LocalAppsSettings.tsx
    localAppsSettings: {
      readChats: 'Read chats',
      seeThisMachineSChats: 'See this machine’s chats as they run.',
      driveChats: 'Drive chats',
      sendMessagesAnswerApprovalsChange: 'Send messages, answer approvals, change model or preset, and stop.',
      startChats: 'Start chats',
      startNewChatsWithA: 'Start new chats with a prompt and skills.',
      giveAgentsToolsFromThis: 'Give agents tools from this app',
      offerToolsThatRunIn: 'Offer tools that run in the app. Each call follows the chat’s permissions.',
      updateStudio: 'Update BuildDog',
      installUpdatesAndRestartRunning: 'Install updates and restart. Running turns finish first.',
      changeSettings: 'Change settings',
      setOrRemoveAPIKeys: 'Set or remove API keys, and revoke auto-approve rules.',
      hearExtensions: 'Hear extensions',
      receiveExtensionsEventsAndNotificati:
        'Receive extensions’ events and notifications, and run their read-only actions.',
      useExtensions: 'Use extensions',
      runExtensionsActionsThatChange:
        'Run extensions’ actions that change things, within the permissions you gave each.',
      theChatsItStarts: 'The chats it starts',
      everyChatAndTerminalAgent: 'Every chat and terminal agent here',
      revoke: (name: unknown) => `Revoke ${name}?`,
      itSDisconnectedAtOnce: 'This app will be disconnected immediately. Pair it again to restore access.',
      revoke2: 'Revoke',
      localApps: 'Local apps',
      whatMayDo: (name: unknown) => `What ${name} may do`,
      itsToolsReach: 'Its tools reach',
      whichAgentsSToolsReach: (name: unknown) => `Which agents ${name}'s tools reach`,
      cancel: 'Cancel',
      noAppsArePaired: 'No apps are paired',
      pairingCodeFor: (name: unknown) => `Pairing code for ${name}`,
      copyThePairingCode: 'Copy the pairing code',
      pairAnApp: 'Pair an app',
      name: 'Name',
      whatTheAppMayDo: 'What the app may do',
      whichAgentsItsToolsReach: 'Which agents its tools reach',
      loosestPresetItsChatsMay: 'Maximum permission level for its chats',
      makePairingCode: 'Make pairing code',
    },
    // src/renderer/src/components/settings/MachineGhRow.tsx
    machineGhRow: {
      checking: 'Checking ',
      didNotSayWhether: ' did not say whether ',
      isInstalled: ' is installed.',
      notInstalledNo: 'Not installed — no ',
      installItThereWith: 'Install it there with ',
      installItThereAs: 'Install it there as ',
      installedNotSignedInRun: 'Installed, not signed in. Run ',
      inATerminalOn: ' in a terminal on ',
      orReuseThisPCS: ", or reuse This PC's sign-in with ",
      insideWSL: ' inside WSL',
      gitHubCLIOn: (label: unknown) => `GitHub CLI on ${label}`,
    },
    // src/renderer/src/components/settings/MachineMarkPicker.tsx
    machineMarkPicker: {
      kindAndColourFor: (name: unknown) => `Kind and colour for ${name}`,
      changeTheMarkFor: (name: unknown) => `Change the mark for ${name}`,
      change: 'Change',
      kind: 'Kind',
      kindFor: (name: unknown) => `Kind for ${name}`,
      colour: 'Colour',
      colourFor: (name: unknown) => `Colour for ${name}`,
      useTheDefaults: 'Use the defaults',
    },
    // src/renderer/src/components/settings/MachinesSettingsTab.tsx
    machinesSettingsTab: {
      loopbackElseTheBridge: 'Loopback, else the bridge',
      alwaysTheBridge: 'Always the bridge',
      machines: 'Machines',
      wSLDidNotAnswer: "WSL didn't respond. Check that WSL is running.",
      wSLDistributionsNotTurnedOn: 'WSL distributions not turned on',
      noWSLDistributionsInstallOne: 'No WSL distributions. Install one with ',
      wslInstall: 'wsl --install',
      newContainer: 'New container',
      addAnSSHMachine: 'Add an SSH machine',
      pairedOverTheTailnetManage: 'This machine is paired over the tailnet.',
      remoteSettings: 'Remote settings',
      agentCLIsOnThisMachine: (label: unknown) => `Agent CLIs on this machine, ${label}`,
      agentCLIsOnThisMachine2: 'Agent CLIs on this machine',
      shell: 'Shell',
      shell2: (label: unknown) => `${label} shell`,
      bashLi: 'bash -li',
      environment: 'Environment',
      environment2: (label: unknown) => `${label} environment`,
      nAMEValue: 'NAME=value, one per line',
      studioServer: 'BuildDog server',
      serverConnection: (label: unknown) => `Server connection, ${label}`,
    },
    // src/renderer/src/components/settings/McpHttpSettings.tsx
    mcpHttpSettings: {
      revoke: (clientName: unknown) => `Revoke ${clientName}?`,
      itsTokenStopsWorkingNow: 'Its token stops working now. Copy a new MCP URL to reconnect.',
      revoke2: 'Revoke',
      mCPOverHTTP: 'MCP over HTTP',
      copyMCPURL: 'Copy MCP URL',
      client: 'Client',
      cancel: 'Cancel',
      makeANewMCPURL: 'Make a new MCP URL in the desktop app, or on the server with',
      studioServerMcpTokenName: 'studio-server mcp-token --name <client>',
    },
    // src/renderer/src/components/settings/modelDiscoveryLine.ts
    modelDiscoveryLine: {
      isNotInstalledOnThis: (name: unknown) => `${name} is not installed on this machine.`,
      hasNoWayToReport: (name: unknown) => `${name} has no way to report its models.`,
      didNotListItsModels: (name: unknown) => `${name} did not list its models.`,
    },
    // src/renderer/src/components/settings/ModuleSettingsSection.tsx
    moduleSettingsSection: {
      couldnTLoadOtherSettings: (label: unknown) => `${label} couldn't load. Other settings still work.`,
      from: (moduleId: unknown) => `From ${moduleId}`,
      tryAgain: 'Try again',
      loading: (label: unknown) => `Loading ${label}`,
    },
    // src/renderer/src/components/settings/ExtensionCatalogueBrowse.tsx
    extensionCatalogueBrowse: {
      listsNoExtensionsYet: 'This catalogue lists no extensions yet.',
      nothingMatches: 'Nothing here matches.',
      catalogue: 'Catalogue',
      official: 'Official',
      community: 'Community',
      refresh: 'Refresh',
      addCatalogue: 'Add catalogue',
      searchTheCatalogue: 'Search the catalogue',
      search: 'Search',
      categories: 'Categories',
      readFrom: (url: unknown) => `Read from ${url}.`,
      removeThisCatalogue: 'Remove this catalogue',
      removeTheCommunityCatalogue: 'Remove the community catalogue',
      readingTheCatalogue: 'Reading the catalogue…',
      backToAllExtensions: 'Back to all extensions',
      readingItsPage: 'Reading its page…',
      install: 'Install',
      updateTo: (version: unknown) => `Update to ${version}`,
      installed: 'Installed',
      blockedVersion: 'BuildDog blocked this version.',
      installedElsewhere: (from: unknown, catalogue: unknown) =>
        `It is installed from ${from}, and updates only from there. To install it from ${catalogue}, uninstall it first.`,
      alsoListedBy: (names: unknown) => `Also listed by ${names}.`,
      whatItAsksFor: 'What it asks for',
      permissionsToReview: 'Permissions to review',
      otherAccess: 'Other access',
      noPermissions: 'No permissions.',
      whatItAdds: 'What it adds',
      addsNothing: "It doesn't add anything.",
      source: 'Source',
      whatChanged: 'What changed',
      whatChangedIn: (version: unknown) => `What changed in ${version}`,
      releasesListed: (versions: unknown) => `Releases listed: ${versions}.`,
    },
    // src/renderer/src/components/settings/GitInstallDialog.tsx
    gitInstallDialog: {
      title: 'Install from a git URL',
      versionHint:
        'To install a particular version, add #<branch, tag or commit> to the URL. BuildDog marks an extension installed this way as unverified.',
      gitUrl: 'Git URL',
      folder: 'Folder',
      repositoryRoot: 'Leave empty for the repository root',
      pluginFolders: 'Plugin folders',
      cancel: 'Cancel',
      install: 'Install',
    },
    // src/renderer/src/components/settings/DevFolderApprovalHost.tsx
    devFolderApprovalHost: {
      couldNotApprove: (name: unknown) => `Couldn’t approve ${name}. Review it in Settings > Extensions.`,
    },
    // src/renderer/src/components/settings/useExtensionCatalogues.ts
    useExtensionCatalogues: {
      onlyTheOwner: 'Only the owner of this copy of BuildDog adds catalogues.',
    },
    // src/renderer/src/components/settings/ModulesSettingsTab.tsx
    modulesSettingsTab: {
      install: 'Install',
      fromAFolder: 'From a folder',
      asADevelopmentFolder: 'As a development folder',
      fromAGitUrl: 'From a git URL',
      fromACatalogue: 'From a catalogue',
      browseMarketplace: 'Browse marketplace',
      comingSoon: 'Coming soon',
      alwaysOn: 'Always on',
      enable: (displayName: unknown) => `Enable ${displayName}`,
      copied: (id: unknown) => `Copied ${id}`,
      extensions: 'Extensions',
      searchExtensions: 'Search extensions',
      show: 'Show',
      all: 'All',
      needsReview: 'Needs review',
      toReview: (reviewCount: unknown) => `${reviewCount} to review`,
      on: 'On',
      off: 'Off',
      nothingMatches: 'Nothing matches “',
      installed: 'Installed',
      builtIn: 'Built in',
      update: (displayName: unknown) => `Update ${displayName}`,
      updateToV: (displayName: unknown, latestVersion: unknown) => `Update ${displayName} to v${latestVersion}?`,
      cancel: 'Cancel',
      trustAndUpdate: 'Trust and update',
      addTheCommunityCatalogue: 'Add the community catalogue?',
      addCatalogueUrl: (url: unknown) => `Add catalogue ${url}?`,
      catalogueReadsFromThenOn:
        'BuildDog reads the extensions it lists from then on and labels them with its name and owner. Nothing is installed until you press Install on an extension’s page.',
      addCatalogue: 'Add catalogue',
      couldNotAddCatalogue: 'Couldn’t add the catalogue',
      addACatalogue: 'Add a catalogue',
      gitUrl: 'Git URL',
      continue: 'Continue',
      removeTheCommunityCatalogue: 'Remove the community catalogue?',
      removeCatalogueUrl: (url: unknown) => `Remove catalogue ${url}?`,
      installedStays: 'What you installed from it stays, and no longer updates.',
      remove: 'Remove',
    },
    // src/renderer/src/components/settings/ProjectKnowledgeList.tsx
    projectKnowledgeList: {
      openAWorkspaceFirst: 'Open a workspace first.',
      knowledgeBase: 'Knowledge base',
      current: 'Current',
      notSet: 'Not set',
      kind: { folder: 'folder', repository: 'GitHub repository', mcp: 'MCP server' },
      change: 'Change',
      set: 'Set',
      remove: 'Remove',
      changeFor: (name: string) => `Change the knowledge base for ${name}`,
      setFor: (name: string) => `Set a knowledge base for ${name}`,
      removeFor: (name: string) => `Remove the knowledge base for ${name}`,
    },
    // src/renderer/src/components/settings/providerSettings.ts
    providerSettings: {
      restartTheAppToUse: 'Restart the app to use this tab.',
      conversationProvidersAreUnavailable: 'Conversation providers are unavailable.',
    },
    // src/renderer/src/components/settings/ProviderSettingsTab.tsx
    providerSettingsTab: {
      removeAPIKey: (displayName: unknown) => `Remove ${displayName} API key?`,
      removesTheKeyFromThis: 'Removes the key from this device. You can add it again later.',
      removeKey: 'Remove key',
      providers: 'Providers',
      checkingForChanges: 'Checking for changes',
      loadingProviders: 'Loading providers…',
      couldNotLoadTheConversation: 'Could not load the conversation providers.',
      retry: 'Retry',
      noProvidersInstalled: 'No providers installed.',
      conversationProviders: 'Conversation providers',
      aPIKeyIsSaved: (displayName: unknown) => `${displayName} API key is saved`,
      setFromTheEnvironment: 'Set from the environment.',
      keptForThisSessionOnly: 'BuildDog keeps this key only until you quit the app.',
      aPIKey: ' API key',
      pasteAPIKey: 'Paste API key',
    },
    // src/renderer/src/components/settings/QuitConfirmationSetting.tsx
    quitConfirmationSetting: {
      askBeforeQuittingWhileAgents: 'Ask before quitting while agents are working',
    },
    // src/renderer/src/components/settings/RemoteMcpSection.tsx
    remoteMcpSection: {
      mCPClients: 'MCP clients',
      mCPURL: 'MCP URL',
      copyTheMCPURL: 'Copy the MCP URL',
      hTTPSWithTailscaleServe: 'HTTPS with Tailscale Serve',
      clientRegistrations: 'Client registrations',
      reset: 'Reset',
      whatMayDo: (name: unknown) => `What ${name} may do`,
      cancel: 'Cancel',
      save: 'Save',
      revoke: 'Revoke',
    },
    // src/renderer/src/components/settings/RemoteTailnetSettingsTab.tsx
    remoteTailnetSettingsTab: {
      mCPRegistrationsResetClientsRegister: 'MCP registrations reset. Clients register again at next sign-in.',
      pairedWith: (machineName: unknown) => `Paired with ${machineName}.`,
      copied: (label: unknown) => `${label} copied.`,
      couldNotCopyThe: (toLowerCase: unknown) => `Could not copy the ${toLowerCase}.`,
      remote: 'Remote',
      remoteControlOverYourTailnet: 'Remote control over your tailnet',
      cancel: 'Cancel',
      pairADevice: 'Pair a device',
      moreWaysToPair: 'More ways to pair',
      pasteAPairingLink: 'Paste a pairing link',
      machines: 'Machines',
      sprintengineTailnetPair: 'sprintengine-tailnet://pair?…',
      pairingLink: 'Pairing link',
      pair: 'Pair',
      waitingToBeAnswered: 'Waiting to be answered',
      codesToTypeOnOther: 'Codes to type on other machines',
      pairingCode: 'Pairing code',
      copyThePairingLink: 'Copy the pairing link',
      theListenerIsNotRunning: "Remote control isn't running. Turn it on to continue.",
      askedForASixDigit: "Asked for a six-digit code? It's shown on the machine that asked, not here.",
      scopesInThisCode: 'Scopes in this code',
      copyLink: 'Copy link',
    },
    // src/renderer/src/components/settings/RestartBanner.tsx
    restartBanner: {
      later: 'Later',
      restartNow: 'Restart now',
    },
    // src/renderer/src/components/settings/LogSettingsTab.tsx
    logSettingsTab: {
      log: 'Log',
      copyAll: 'Copy all',
      copy: 'Copy',
      openLogFolder: 'Open log folder',
      clear: 'Clear',
      more: 'More',
      moreLogActions: 'More log actions',
      show: 'Show',
      allCount: (count: number) => `All ${count}`,
      errorsCount: (count: number) => `Errors ${count}`,
      warningsCount: (count: number) => `Warnings ${count}`,
      nothingHasGoneWrong: 'Nothing has gone wrong',
      noErrors: 'No errors',
      noWarnings: 'No warnings',
    },
    // src/renderer/src/components/settings/SettingsPanel.tsx
    settingsPanel: {
      general: 'General',
      log: 'Log',
      profile: 'Profile',
      appearance: 'Appearance',
      shortcuts: 'Shortcuts',
      settledChats: 'Settled chats',
      agents: 'Agents',
      providers: 'Providers',
      machines: 'Machines',
      worktrees: 'Worktrees',
      artifacts: 'Artifacts',
      versionControl: 'Version control',
      ticketTrackers: 'Ticket trackers',
      knowledge: 'Knowledge',
      designSystem: 'Design system',
      extensions: 'Extensions',
      remote: 'Remote',
      reCheckEveryCLIAnd: 'Re-check every CLI and its models now',
      reCheckingEveryCLI: 'Re-checking every CLI',
      reCheckEveryCLINow: 'Re-check every CLI now',
      checking: 'Checking…',
      available: 'Available',
      availabilityUnknownTheCheckDid: 'Availability unknown — the check did not complete',
      reCheckNow: 'Re-check now',
      versionControlCouldNotBe: 'Version control could not be checked.',
      fromTheModule: (moduleId: unknown) => `From the ${moduleId} extension`,
      settingsCategories: 'Settings categories',
      // The Settings page's way back, at the head of its sections in the sidebar.
      chats: 'Chats',
      interface: 'Interface',
      chatList: 'Chat list',
      byProject: 'By project',
      byStatus: 'By status',
      byDate: 'By date',
      allChats: 'All chats',
      workingSection: 'Move working chats to the top',
      showSidebarAtTheEdge: 'Show sidebar at the edge',
      openFilesIn: 'Open files in',
      editorWindow: 'Editor window',
      inTheApp: 'In the app',
      windowMaterial: 'Window material',
      glass: 'Glass',
      tinted: 'Tinted',
      solid: 'Solid',
      agentCharacters: 'Show working agents as characters in the Files tree',
      showSubscriptionUsageLimits: 'Show subscription usage limits',
      chatPills: 'Show agent activity above the message box',
      quietProjectIcons: 'Gray out project icons',
      fonts: 'Fonts',
      downloadUpdatesAutomatically: 'Download updates automatically',
      accessToken: 'Access token',
      fineGrainedGitHubToken: 'Fine-grained GitHub token',
      cancel: 'Cancel',
      save: 'Save',
      replace: 'Replace',
      clear: 'Clear',
      checkForCLIUpdates: 'Check for CLI updates',
      memory: 'Memory',
      done: 'Done',
      settings: 'Settings',
      closeSettings: 'Close settings',
      notSignedIn: 'Not signed in',
      signIn: 'Sign in',
      organization: 'Organization',
      refreshAccount: 'Refresh account',
      signOut: 'Sign out',
    },
    // src/renderer/src/components/settings/settingsRegistry.ts
    settingsRegistry: {
      keepRunningWhenTheLast: 'Keep running when the last window closes',
      shareAnonymousUsageData: 'Share anonymous usage data',
      pauseIdleTerminalsAfter: 'Pause idle terminals after',
      minutes: 'minutes',
      alwaysKeepRunning: 'Number of recent terminals that are never paused',
    },
    // src/renderer/src/components/settings/SettledChatsSettingsTab.tsx
    settledChatsSettingsTab: {
      settleAfterQuietDays: 'Settle after quiet days',
      appliesToChatsWithAutoSettle: 'This applies only to chats you turned Auto-settle on for, from the chat’s menu.',
      theChatWasNotBrought: 'The chat was not brought back',
      settledChats: 'Settled chats',
      settleWhenItsPullRequests: 'Settle when its pull requests merge',
      keepChatsWithAnOpen: 'Keep chats with an open pull request',
      noSettledChats: 'No settled chats.',
      settleAChatFromIts: (quietDays: unknown) =>
        `Settle a chat from its menu, or let Auto-settle do it after ${quietDays} without activity.`,
      allSelected: (length: unknown) => `All ${length} selected`,
      selectAll: 'Select all',
      show: 'Show ',
      clearSelection: 'Clear selection',
      deleteTheSelectedChatsAnd: 'Delete the selected chats and their history for good',
      delete: 'Delete ',
      deleteOne: 'Delete',
      select: (title: unknown) => `Select ${title}`,
      settled: ' · Settled ',
      unSettle: (title: unknown) => `Un-settle ${title}`,
      unSettle2: 'Un-settle',
      open: (title: unknown) => `Open ${title}`,
      open2: 'Open',
      deleteChat: (title: unknown) => `Delete ${title}`,
    },
    // src/renderer/src/components/settings/SshMachinesSection.tsx
    sshMachinesSection: {
      everythingThroughTheMachine: 'Everything, through the machine',
      onlyItsLocalhost: 'Only its localhost',
      nothingTabsUseThisComputer: 'Nothing (tabs use this computer)',
      disconnect: (label: unknown) => `Disconnect, ${label}`,
      disconnect2: 'Disconnect',
      retryTheUpdate: (label: unknown) => `Retry the update, ${label}`,
      retryUpdate: 'Retry update',
      updateTheStudioServer: (label: unknown) => `Update the BuildDog server, ${label}`,
      updateTheStudioServerOn: (label: unknown) => `Update the BuildDog server on ${label}?`,
      itWasStartedOutsideThis:
        'It was started outside this app and may serve other clients. Its chats get a minute to finish first.',
      updateIt: 'Update it',
      update: 'Update',
      reachedAs: 'Reached as',
      studioServer: 'BuildDog server',
      keepTheServerRunning: 'Keep the server running',
      browserTabsNetwork: "Browser tabs' network",
      browserTabTrafficThrough: (label: unknown) => `Browser tab traffic through ${label}`,
      downloadNodeJsOnThe: 'Download Node.js on the machine',
      installDirectory: 'Install directory',
      setThisOnlyWhenNoexec:
        'Set this only when the machine’s home folder is mounted noexec. BuildDog then installs its runtime and server here.',
      localShareSprintengineStudio: '~/.local/share/sprintengine-studio',
      stopTheStudioServerOn: (label: unknown) => `Stop the BuildDog server on ${label}?`,
      runningChatsGetAMinute: 'Running chats get a minute to finish.',
      stopIt: 'Stop it',
      stopServerOn: 'Stop server on ',
      diagnostics: 'Diagnostics',
      forget: (label: unknown) => `Forget ${label}?`,
      itsChatsStayOnThe: 'Its chats stay on the machine. Its server stops on its own when idle.',
      forget2: 'Forget',
      deleteTheContainersOnFirst: (label: unknown) => `Delete the containers on ${label} first?`,
      eachIsShownWithWhat: (message: unknown) =>
        `${message} Each is shown with what exists only in it before it is deleted.`,
      deleteThemThenForget: 'Delete them, then forget',
      forgetSContainerRecordsOnly: (label: unknown) => `Forget ${label}'s container records only?`,
      theContainersStayOnUntracked: (label: unknown) =>
        `The containers stay on ${label}, untracked. Only do this if ${label} is gone.`,
      forgetTheRecords: 'Forget the records',
      addSSHMachine: 'Add SSH machine',
      aliasOrUserHostPort: 'SSH alias or user@host:port',
      check: 'Check',
      fromYourSSHConfig: 'From your SSH config:',
      studioWillConnectTo: 'BuildDog will connect to',
      sSHWillShowItsFingerprint: '. SSH will show its fingerprint to check on first connect.',
      add: 'Add ',
    },
    // src/renderer/src/components/settings/StudioServerSettings.tsx
    studioServerSettings: {
      sSHMachinesPreview: 'SSH machines (preview)',
      restartNow: 'Restart now',
      studioServer: 'BuildDog server',
      openLog: 'Open log',
      restartServer: 'Restart server',
      retry: 'Retry',
    },
    // src/renderer/src/components/settings/StudioSkillsSettings.tsx
    studioSkillsSettings: {
      studioSkills: 'BuildDog skills',
      skillsThatTeachAgentsTo: 'An agent picks up changes here the next time it launches.',
      thatChangeWasNotSaved: 'That change was not saved.',
      switchItAgainToRetry: 'Switch it again to retry.',
      loadingStudioSkills: 'Loading BuildDog skills',
    },
    // src/renderer/src/components/settings/SystemThemeRows.tsx
    systemThemeRows: {
      inLightMode: 'In light mode',
      themeInLightMode: 'Theme in light mode',
      inDarkMode: 'In dark mode',
      themeInDarkMode: 'Theme in dark mode',
    },
    // src/renderer/src/components/settings/tailnetPanelModel.ts
    tailnetPanelModel: {
      loading: 'Loading',
      readingTailnetRemoteControl: 'Checking Tailscale remote control…',
      tailscaleNotDetected: 'Tailscale not detected',
      tailscaleIsnTRunningSo: 'Tailscale isn’t running, so nothing is listening. Start Tailscale and sign in.',
      notOnATailscaleNetwork: 'Not on a Tailscale network. Install Tailscale and sign in to turn this on.',
      off: 'Off',
      unreachableFromYourTailnetTurn: 'Unreachable from your tailnet. Turn it on to pair a device.',
      notListening: 'Not listening',
      onButTheListenerDidn: 'Enabled, but the remote server failed to start.',
      listening: 'Listening',
      pairedDevicesReachStudioAt: (endpoint: unknown) => `Paired devices reach BuildDog at ${endpoint}.`,
    },
    // src/renderer/src/components/settings/TextGenerationSettingsSection.tsx
    textGenerationSettingsSection: {
      matchTheRepository: 'Match the repository',
      conventionalCommits: 'Conventional Commits',
      myOwnInstructions: 'My own instructions',
      textGeneration: 'Text generation',
      nameChatsWithYourAgent: 'Name chats with your agent',
      textGenerationModel: 'Text generation model',
      noSupportedCLIInstalled: 'No supported CLI installed',
      commitAndPullRequestStyle: 'Commit and pull request style',
      yourStyleGuide: 'Your style guide',
      eGPastTenseSubject: 'E.g. past-tense subject, area first, a body only when needed',
    },
    // src/renderer/src/components/settings/ThirdPartyModuleList.tsx
    thirdPartyModuleList: {
      approved: 'Approved',
      contentOnly: 'Content only',
      needsApproval: 'Needs approval',
      cannotBeApproved: 'Can’t be approved',
      invalidSignature: 'Invalid signature',
      noSpecialAccess: 'No special access.',
      updateToV: 'Update to v',
      details: 'Details',
      turnOff: 'Turn off',
      turnOn: 'Turn on',
      reviewAndApprove: 'Review and approve',
      updateToV2: (latestVersion: unknown) => `Update to v${latestVersion}`,
      showFiles: 'Show files',
      copyId: 'Copy id',
      uninstall: 'Uninstall',
      notApproved: 'Not approved',
      noExtensionsInstalled: 'No extensions installed',
      removeDevelopmentFolder: 'Remove development folder',
      originAt: (url: unknown, path: unknown, commit: unknown) => `${url}${path}${commit ? ` at ${commit}` : ''}`,
    },
    // src/renderer/src/components/settings/TicketTrackerSection.tsx
    ticketTrackerSection: {
      trackersArePlugins: 'Trackers are plugins.',
      jiraLinearGitHubAndGitLab: 'Jira, Linear, GitHub and GitLab install from the plugin catalogue.',
      browsePlugins: 'Browse plugins',
    },
    // src/renderer/src/components/settings/TicketTrackersTab.tsx
    ticketTrackersTab: {
      ticketTrackers: 'Ticket trackers',
    },
    // src/renderer/src/components/settings/ApprovalReviewDialog.tsx
    approvalReviewDialog: {
      approve: (displayName: unknown) => `Approve ${displayName}?`,
      approveAgain: (displayName: unknown) => `Approve ${displayName} again?`,
      newInThisVersion: 'New in this version',
      opensFiles: 'Opens your files in its own editor',
      editorOpens: (editor: unknown, files: unknown) => `${editor}: ${files}`,
      hooks: 'Hooks into what your agents and BuildDog do',
      hooksFailClosed: 'If it fails or is slow, it refuses rather than lets the action through',
      hooksThisComputerOnly: 'Applies to chats on this computer only, not to chats in WSL or on SSH machines',
      takesOver: 'Takes over',
      runsInPlaceOf: (command: unknown, builtIn: unknown) => `${command} runs in place of ${builtIn}`,
      takesOverFallsBack: 'If it fails or is slow, BuildDog runs its own',
      forAgents: 'For your agents and chats',
      needsCare: 'Needs care',
      also: 'Also',
      access: 'Access',
      cancel: 'Cancel',
      approveAndTurnOn: 'Approve and turn on',
    },
    // src/renderer/src/components/settings/UpdateChannelSettings.tsx
    updateChannelSettings: {
      updateChannel: 'Update channel',
      stable: 'Stable',
      nightly: 'Nightly',
      switchingBackToStable:
        "Switching back to Stable may install an older build. Changes made on that older build won't carry over when you update again.",
    },
    // src/renderer/src/components/settings/UpdateEverythingCard.tsx
    updateEverythingCard: {
      updateEverything: 'Update everything',
      nothingToUpdate: 'Nothing to update',
      updatesOn: (executionHostLabel: unknown) => `Updates on ${executionHostLabel}`,
    },
    // src/renderer/src/components/settings/AutoCompactChatsSetting.tsx
    autoCompactChatsSetting: {
      autoCompactChatsByDefault: 'Auto compact chats by default',
      compactsAnIdleClaudeChat:
        'Compacts an idle Claude chat just before its prompt cache expires, so the next message doesn’t pay to re-read the whole conversation. A chat’s own menu can switch it for that chat.',
    },
    // src/renderer/src/components/settings/UsageLimitResumeSettings.tsx
    usageLimitResumeSettings: {
      resumeAfterUsageLimits: 'Resume after usage limits',
    },
    // src/renderer/src/components/settings/useThirdPartyExtensions.ts
    useThirdPartyExtensions: {
      uninstallingPluginsNeedsANewer: 'Uninstalling plugins needs a newer build.',
      uninstall: (name: unknown) => `Uninstall ${name}?`,
      uninstall2: 'Uninstall',
      couldNotUninstall: (name: unknown) => `Couldn’t uninstall ${name}.`,
      cannotInstallHere: 'This window cannot install on its copy of BuildDog.',
    },
    // src/renderer/src/components/settings/versionControlProviders.ts
    versionControlProviders: {
      git: 'Git',
      gitHub: 'GitHub',
      gitLab: 'GitLab',
      giteaAndForgejo: 'Gitea and Forgejo',
    },
    // src/renderer/src/components/settings/WorktreesFreeSpaceDialog.tsx
    worktreesFreeSpaceDialog: {
      freeUpSpace: 'Free up space',
      whatToRemove: 'What to remove',
      removeExtraReadyWorktrees: (bytesOf: unknown) => `Remove extra ready worktrees · ${bytesOf}`,
      theMostRecentOnePer: (names: unknown) => `${names}. The most recent one per project stays.`,
      noProjectHasMoreThan: 'No project has more than one ready worktree.',
      removeMergedWorktrees: (bytesOf: unknown) => `Remove merged worktrees · ${bytesOf}`,
      cleanOutsideThePoolAlready: (names: unknown) =>
        `${names}. Clean, outside the pool, already on the default branch.`,
      noCleanMergedWorktreesOutside: 'No clean, merged worktrees outside the pool.',
      clearIgnoredFilesInThe: 'Clear ignored files in the ready worktrees kept',
      dependenciesAndBuildOutputThe: (names: unknown) =>
        `${names}: dependencies and build output. The next agent reinstalls.`,
      noReadyWorktreeIsKept: 'No ready worktree is kept.',
      notMergedNotOffered: (bytesOf: unknown) => `Not merged, not offered · ${bytesOf}`,
      haveUnmergedCommitsRemoveOne: (names: unknown) =>
        `${names} have unmerged commits. Remove one from its own row; its branch is kept.`,
      cancel: 'Cancel',
    },
    // src/renderer/src/components/settings/worktreesSettingsModel.ts
    worktreesSettingsModel: {
      inUse: 'In use',
      holdingWork: 'Holding work',
      ready: 'Ready',
      busy: 'Busy',
      missing: 'Missing',
      merged: 'Merged',
      notMerged: 'Not merged',
      notInThePool: 'Not in the pool',
    },
    // src/renderer/src/components/settings/WorktreesSettingsTab.tsx
    worktreesSettingsTab: {
      removedMissingWorktree: 'Removed the missing worktree from Git.',
      thatDidNotWork: "That didn't work.",
      none: 'None',
      noLimit: 'No limit',
      gB: (gb: unknown) => `${gb} GB`,
      inUse: 'In use',
      readyToReuse: 'Ready to reuse',
      holdingWork: 'Holding work',
      notInThePool: 'Not in the pool',
      stopReusingWorktrees: 'Stop reusing worktrees?',
      the: 'The ',
      readyWorktree: ' ready worktree',
      removedNow: ' removed now',
      onesInUseHoldingChanges: ". Ones in use, holding changes or holding a chat's history stay.",
      turnOffAndRemove: 'Turn off and remove',
      remove: (name: unknown) => `Remove ${name}?`,
      deletesTheFolder: 'Deletes the folder',
      itHasNoUncommittedChanges: '. It has no uncommitted changes.',
      remove2: 'Remove',
      removeWorktree: (length: unknown, value: unknown) => `Remove ${length} worktree${value}?`,
      deletesTheirFolders: 'Deletes their folders',
      noneHasUncommittedChangesBranches: '. None has uncommitted changes; branches are kept.',
      removed: (value: unknown, join: unknown) => `Removed ${value}. ${join}`,
      clearIgnoredFilesIn: (name: unknown) => `Clear ignored files in ${name}?`,
      deletesItsDependenciesAndBuild:
        'Deletes its dependencies and build output. The next agent here reinstalls from scratch.',
      clear: 'Clear',
      commitTheChangesIn: (name: unknown) => `Commit the changes in ${name}`,
      commitsEverythingInItOn: 'Commits everything in it on ',
      thenTheWorktreeGoesBack: ', then the worktree goes back to the pool.',
      commitMessage: 'Commit message',
      commit: 'Commit',
      discardTheChangesIn: (name: unknown) => `Discard the changes in ${name}?`,
      deletesUncommittedChangesAndUntracke:
        "Deletes uncommitted changes and untracked files. Commits are kept. Can't be undone.",
      discard: 'Discard',
      gitPrunedMissingWorktreesBut: (name: unknown) => `Git pruned missing worktrees but couldn't confirm ${name}.`,
      gitKeptItIsLocked: (name: unknown, value: unknown) =>
        `Couldn't remove ${name} because it is locked${value}. Unlock it in the Worktree manager.`,
      gitStillLists: (name: unknown) => `Git still lists ${name}.`,
      gitForgotAndOtherMissing: (name: unknown, others: unknown, value: unknown) =>
        `Removed ${name} and ${others} other missing worktree${value} from Git.`,
      gitForgot: (name: unknown) => `Removed missing worktree ${name} from Git.`,
      worktrees: 'Worktrees',
      worktreesAreManagedFromThe: 'Worktrees are managed from the desktop app.',
      measureEveryWorktreeAgain: 'Measure every worktree again',
      measuringEveryWorktree: 'Measuring every worktree',
      freeUpSpace: 'Free up space…',
      couldNotReadTheWorktrees: 'Could not read the worktrees.',
      overview: 'Overview',
      onDisk: 'On disk',
      pool: 'Pool',
      reuseWorktreesForNewChats: 'Reuse worktrees for new chats',
      readyWorktreesToKeep: 'Ready worktrees to keep per project',
      mostWorktreesPerProject: 'Most worktrees per project',
      giveBackIdleWorktreesAfter: 'Return idle worktrees to pool after',
      diskLimit: 'Disk limit',
      gB2: (diskLimitGb: unknown) => `${diskLimitGb} GB`,
      location: 'Location',
      branches: 'Branches',
      show: 'Show',
      all: (all: unknown) => `All ${all}`,
      inUse2: (value: unknown) => `In use ${value}`,
      ready: (ready: unknown) => `Ready ${ready}`,
      holdingWork2: (held: unknown) => `Holding work ${held}`,
      notInThePool2: (other: unknown) => `Not in the pool ${other}`,
      filterWorktrees: 'Filter worktrees',
      filterByBranchChatOr: 'Filter by branch, chat or path',
      readingEveryWorktree: ' Reading every worktree…',
      noWorktreesYet: 'No worktrees yet.',
      nothingMatches: 'Nothing matches.',
      eachNewChatGetsIts: 'Each new chat gets its own worktree, listed here.',
      clearSelection: 'Clear selection',
      remove3: 'Remove ',
      free: ' · free ',
      showFolder: 'Show folder',
      copyPath: 'Copy path',
      anotherCopyOfStudioManages: 'Another copy of BuildDog manages this pool',
      changeItsWorktreesFromThat: 'Change its worktrees from that copy',
      worktreesOf: (name: unknown) => `Worktrees of ${name}`,
      select: 'Select',
      worktree: 'Worktree',
      status: 'Status',
      lastUsed: 'Last used',
      size: 'Size',
      actions: 'Actions',
      notInThePoolOther: 'Not in the pool: other worktrees of this project',
      showInFinder: 'Show in Finder',
      clearIgnoredFiles: 'Clear ignored files…',
      remove4: 'Remove…',
      stashChangesAndReuse: 'Stash changes and reuse',
      keepItOutOfThe: 'Keep it out of the pool',
      discardChanges: 'Discard changes…',
      select2: (name: unknown) => `Select ${name}`,
      working: 'Working',
      cancelInstall: 'Cancel install',
      commit2: 'Commit…',
      openChat: 'Open chat',
      prune: 'Prune',
      moreFor: (name: unknown) => `More for ${name}`,
      installDependenciesWhenTheLockfile: 'Install dependencies when the lockfile changes',
      reinstallsBeforeAnAgentStarts:
        "This runs the project's install scripts as you, so turn it on only for code you trust.",
      installCommand: 'Install command',
      installCommandFor: (projectName: unknown) => `Install command for ${projectName}`,
      fromTheLockfile: 'From the lockfile',
      branchPrefix: 'Branch prefix',
      noPrefix: 'No prefix',
      newWorktreesAreNamed: 'New worktrees are named ',
      settled: ' (settled)',
      byTheAgentWorktreeLease: ', leased by an agent',
      returnsToThePoolWhen: (leasedAt: unknown, value: unknown) =>
        `${leasedAt}${value}. Returns to the pool when its chat is done, or once idle, clean and pushed.`,
      staysOnDiskUntilIts: (toUpperCase: unknown, slice: unknown) =>
        `${toUpperCase}${slice}. Stays on disk until its ignored files are cleared.`,
      commitTo: 'Commit to ',
      stashAndReuse: 'Stash and reuse',
      removeFromThePool: 'Remove from the pool…',
      notMeasuredYet: 'Not measured yet.',
    },
  },
  store: {
    // src/renderer/src/store/generatedWorkspaceTitle.ts
    generatedWorkspaceTitle: {
      modelTitlesAreOffOr: 'Model titles are off, or no installed CLI can write them.',
      noMessageOfYoursTo: 'No message of yours to title this chat from.',
      theModelAnsweredWithNo: "The model didn't return a title.",
    },
    // src/renderer/src/store/slices/workspacesSlice.ts
    workspacesSlice: {
      wasNotChanged: (name: unknown) => `“${name}” was not changed`,
    },
    // src/renderer/src/store/workspaceStore.ts
    workspaceStore: {
      wasNotSaved: (name: unknown) => `“${name}” was not saved`,
      firstMessage: (message: unknown, firstMessage: unknown) => `${message} First message: “${firstMessage}”`,
    },
    // src/renderer/src/store/workspaceSyncClient.ts
    workspaceSyncClient: {
      unknownError: 'unknown error',
      studioDidnTAnswer: (value: unknown) => `BuildDog didn't respond: ${value}.`,
      failedToReplayMissedWorkspace: 'Failed to replay missed workspace sync events after a sequence gap.',
      workspaceSyncReplayAfterSequence: (previousSequence: unknown, sequence: unknown) =>
        `Lost workspace sync between updates ${previousSequence} and ${sequence}.`,
      failedToReadTheWorkspace: 'Failed to read the workspace sync snapshot after replay recovery.',
      workspaceSyncAPIIsUnavailable: 'Workspace sync API is unavailable; skipped noncontiguous workspace sync event.',
      failedToReadTheWorkspace2: 'Failed to read the workspace sync snapshot after a reconnect.',
      workspaceSyncEventApplicationFailed: 'Workspace sync event application failed.',
      workspaceSyncAPIIsUnavailable2: 'Workspace sync API is unavailable; multi-window selection events are disabled.',
      failedToSubscribeToWorkspace: 'Failed to subscribe to workspace sync events.',
      failedToReadTheWorkspace3: 'Failed to read the workspace sync snapshot.',
      workspaceSyncAPIIsUnavailable3: (type: unknown) => `Workspace sync API is unavailable; ${type} stays local-only.`,
      workspaceSyncDispatchThrew: (value: unknown) => `Workspace sync dispatch threw: ${value}.`,
      workspaceSyncRejected: (type: unknown, reason: unknown, message: unknown) =>
        `Couldn't sync ${type} (${reason}): ${message}`,
      theChatWasRemoved: 'The chat was removed.',
      workspaceSyncAPIIsUnavailable4: (kind: unknown) =>
        `Workspace sync API is unavailable; a ${kind} stays local-only.`,
      thisWindowHasNoMain: 'Lost connection to BuildDog. Reload the window.',
      mainRefusedA: (kind: unknown, code: unknown, message: unknown) =>
        `BuildDog rejected ${kind} (${code}): ${message}`,
      aGotNoAnswer: (kind: unknown, value: unknown) => `No response for ${kind}: ${value}.`,
      couldnTReachStudioTry: "Couldn't reach BuildDog. Try again.",
    },
    // src/renderer/src/store/localChatRecord.ts
    localChatRecord: {
      thisWindowCantReachBuildDog: "This window can't reach BuildDog.",
    },
  },
  studio: {
    // src/renderer/src/studio/agentSettings.double.ts
    agentSettingsDouble: {
      noVersionChecksHere: 'No version checks here.',
      noTitlesHere: 'No titles here.',
      noDraftsHere: 'No drafts here.',
    },
    // src/renderer/src/studio/agentSetup.double.ts
    agentSetupDouble: {
      nothingSetUpHere: 'Nothing set up here.',
      noWorkspaceHere: 'No workspace here.',
      noSkillsHere: 'No skills here.',
    },
    // src/renderer/src/studio/agentSkills.double.ts
    agentSkillsDouble: {
      nothingHere: 'Nothing here.',
    },
    // src/renderer/src/studio/artifacts.ts
    artifacts: {
      thisStudioDoesNotPublish: 'This copy of BuildDog does not publish artifacts.',
    },
    // src/renderer/src/studio/chatStores.double.ts
    chatStoresDouble: {
      noUsageHere: 'No usage here.',
    },
    // src/renderer/src/studio/files.double.ts
    filesDouble: {
      nothingIsThere: 'Nothing is there.',
    },
    // src/renderer/src/studio/moduleMethods.ts
    moduleMethods: {
      thisStudioDoesNotServe: 'This copy of BuildDog does not serve extension methods.',
      thisWindowHasNoStudio: 'This window has no BuildDog connection.',
    },
    // src/renderer/src/studio/pairedCanvas.ts
    pairedCanvas: {
      thatMachineIsNotPaired: 'That machine is not paired here.',
      canTShareItsBoards: (machineName: unknown) =>
        `${machineName} can't share its boards here yet. Update BuildDog there.`,
      isnTOfferingItsBoards: (machineName: unknown) =>
        `${machineName} isn't offering its boards. Open BuildDog there and try again.`,
      nameTheWorkspaceWhoseBoards: 'Select a workspace to list its boards.',
      nameTheBoardToShow: 'Select a board to open.',
    },
    // src/renderer/src/studio/environmentChatRecords.ts
    pairedChats: {
      thisComputer: 'This computer',
      canTFromHereYet: (machineName: unknown, doing: unknown) =>
        `${machineName} can’t ${doing} from here yet. Update BuildDog there.`,
      canTListItsChats: (machineName: unknown) =>
        `${machineName} can’t list its chats here yet. Update BuildDog there.`,
      nameTheRemoteChat: 'Select a remote chat.',
      canTStopWatchingPull: (machineName: unknown) =>
        `${machineName} can’t stop watching pull requests from here yet. Update BuildDog there.`,
      thatIsNotAChange: "This action isn't supported for this chat.",
      canTFromHereYet2: (machineName: unknown, ask: unknown) =>
        `${machineName} can’t ${ask} from here yet. Update BuildDog there.`,
      canTDeleteItsChats: (machineName: unknown) =>
        `${machineName} can’t delete its chats from here yet. Update BuildDog there.`,
      searchForToCharacters: (STUDIO_CHAT_SEARCH_MIN_CHARS: unknown, STUDIO_CHAT_SEARCH_MAX_CHARS: unknown) =>
        `Search for ${STUDIO_CHAT_SEARCH_MIN_CHARS} to ${STUDIO_CHAT_SEARCH_MAX_CHARS} characters.`,
      canTSearchItsChats: (machineName: unknown) =>
        `${machineName} can’t search its chats from here yet. Update BuildDog there.`,
      doesnTShareItsChat: (machineName: unknown) =>
        `${machineName} doesn’t share its chat permissions yet. Update BuildDog there.`,
      nameTheRule: 'Select a rule.',
      chat: 'Chat',
    },
    // src/renderer/src/studio/environmentDiscovery.ts
    environmentDiscovery: {
      updateToStartInAFolder: (machineName: unknown) =>
        `${machineName} can't start a chat in a folder named from here yet. Update BuildDog there, or pick one of its projects.`,
      thisPairingMayNotRead: "This pairing may not read that machine's workspaces.",
      nameTheWorkspaceWhoseCheckout: 'Select a workspace to inspect.',
      nameTheWorkspaceWhoseSkills: 'Name the workspace whose skills to list.',
      canTTakeSkillsFrom: (machineName: unknown) =>
        `${machineName} doesn't support remote skills yet. Update BuildDog there, or remove the skills.`,
      nameTheRemoteWorkspaceTo: 'Select a remote workspace to start the chat in.',
      nameTheWorktreeToStart: 'Select a worktree to start the chat in.',
      canTStartChatAgents: (machineName: unknown) =>
        `${machineName} can't start chat agents from here yet. Update BuildDog there.`,
      itsFirstMessageDidNot: (first: unknown) => `Chat started, but the first message couldn't be sent: ${first}`,
      chat: 'Chat',
    },
    // src/renderer/src/studio/knowledgeBases.ts
    knowledgeBases: {
      machineNeedsUpdate: (machineName: string) =>
        `${machineName} can't keep a knowledge base yet. Update BuildDog there.`,
    },
    // src/renderer/src/studio/pairedSchedules.ts
    pairedSchedules: {
      canTTakeSchedulesFrom: (machineName: unknown) =>
        `${machineName} doesn't support remote schedules yet. Update BuildDog there.`,
      didnTAnswerInTime: (machineName: unknown, done: unknown) =>
        `${machineName} didn't respond in time. The schedule may still be ${done}; retrying is safe.`,
      isnTConnectedNothingWas: (machineName: unknown, done: unknown) =>
        `${machineName} isn't connected; nothing was ${done}. Try again once it's back.`,
      nameTheScheduledAgent: 'Select a scheduled agent.',
      runPauseResumeOrDelete: 'Run, pause, resume or delete it.',
      aScheduleNeedsAProject: 'A schedule needs a project, a prompt, a time and a CLI.',
      thatMachineScheduledItBut: "That machine scheduled it, but this build can't read the reply.",
      aScheduleNeedsAPrompt: 'A schedule needs a prompt, a time and a CLI.',
      thatMachineSavedItBut: "That machine saved it, but this build can't read the reply.",
      theRunDidNotStart: 'The run did not start.',
    },
    // src/renderer/src/studio/environmentChats.ts
    environmentChats: {
      offline: 'Offline.',
    },
    // src/renderer/src/studio/terminals.double.ts
    terminalsDouble: {
      noTerminalsHere: 'No terminals here.',
    },
  },
  // What the server and its agents' tools tell a caller held to a permission limit.
  server: {
    // src/main/environments/ssh/ssh-environment.ts, src/server/wsl/wsl-environment-manager.ts and
    // src/main/environments/container/container-machines.ts: a build without the server that
    // other machines run. How to fix it is a developer's, so it goes to the log.
    noServerInBuild: {
      ssh: "This build of BuildDog can't set up other machines.",
      wsl: "This build of BuildDog can't set up WSL.",
      container: "This build of BuildDog can't make containers.",
    },
    // src/main/conversation-runtime.ts and src/server/core/conversation-host.ts
    callerLimit: {
      chatRunsLooserThanLimit: (running: string, limit: string) =>
        `This conversation runs on "${running}", looser than the "${limit}" this command may drive it at. Lower its preset first.`,
    },
    // src/server/rpc/studio-rpc-router.ts
    studioRpcRouter: {
      chatRunsLooserThanApp: (ceiling: string) =>
        `This conversation runs looser than the "${ceiling}" this app is allowed. Lower its preset first, or pair the app again with a looser ceiling.`,
    },
    // src/main/providers/acp-conversation-provider.ts
    acpConversationProvider: {
      noConversationOpen: 'No conversation is open.',
      noModelSelection: 'This ACP agent does not expose model selection. Choose the default model.',
    },
    // src/main/filesystem-read.ts
    filesystemRead: {
      imageTooLargeToAttach: (size: string, limit: string) =>
        `it is ${size}, and an image can be attached only up to ${limit}.`,
    },
    // src/main/conversation-ipc-inputs.ts
    conversationIpcInputs: {
      cwdMustBeAbsolute: 'cwd is the absolute folder a chat runs in.',
    },
    // src/server/agent-setup/knowledge-bases.ts
    knowledgeBases: {
      folderMissing: (path: string) =>
        `The knowledge base at ${path} isn't on this machine, so this chat starts without it.`,
      pullFailed: (repository: string, reason: string) =>
        `Couldn't update the knowledge base ${repository}, so this chat reads the copy it already has. ${reason}`.trim(),
      copyFailed: (repository: string, reason: string) =>
        `Couldn't copy the knowledge base ${repository} to this machine, so this chat starts without it. ${reason}`.trim(),
      serverNotInstalled: (name: string) =>
        `The knowledge base's MCP server ${name} isn't installed on this machine, so this chat starts without it.`,
      serverNotTaken: (name: string, agent: string) =>
        `A ${agent} chat can't run MCP servers of its own, so it starts without the knowledge base ${name}.`,
      noSuchFolder: (path: string) => `There's no folder at ${path} on this machine.`,
      noSuchServer: "That MCP server isn't installed on this machine.",
      needsSettingsWrite:
        "A repository or an MCP server runs with this machine's own credentials, so this device needs to be allowed to change settings to pick one.",
      noGitHubCli: "The GitHub CLI isn't installed on this machine. Type owner/name or a GitHub link instead.",
      gitHubSignedOut: "The GitHub CLI on this machine isn't signed in. Type owner/name or a GitHub link instead.",
      gitHubUnreadable: "GitHub didn't list your repositories. Type owner/name or a GitHub link instead.",
    },
    // src/main/automation/conversation-chat-tools.ts
    conversationChatTools: {
      agentMayNotDriveLooserChat: (ceiling: string, detail: string) =>
        `This agent runs on the "${ceiling}" permission preset, and an agent may only message chats that run at its level or stricter. ${detail}`.trim(),
    },
  },
  studioServer: {
    // src/renderer/src/components/studioServer/studioServerToast.ts
    studioServerToast: {
      stopped: 'BuildDog server stopped',
      restarting: "Restarting it. Chats can't run until it's back.",
      didNotRestart: "It couldn't restart on its own. Chats can't run until it does.",
      retry: 'Retry',
      openLog: 'Open log',
    },
  },
  studioSkills: {
    // src/renderer/src/components/studioSkills/StudioSkillSuggestion.tsx
    studioSkillSuggestion: {
      skillForAgents: (name: unknown) => `${name} skill for agents`,
      installThe: ' Install the ',
      skillForEveryWorkspaceOr: ' skill for every workspace, or later in Settings.',
      install: 'Install',
      notNow: 'Not now',
      didnTSaveTryAgain: "Didn't save. Try again, or use Settings › Agents.",
    },
  },
  terminal: {
    // src/renderer/src/components/terminal/TerminalFindBar.tsx
    terminalFindBar: {
      findInTerminal: 'Find in terminal',
    },
    // src/renderer/src/components/terminal/TerminalJumpToLatest.tsx
    terminalJumpToLatest: {
      jumpToLatest: 'Jump to latest',
    },
    // src/renderer/src/components/terminal/TerminalLinkMenu.tsx
    terminalLinkMenu: {
      open: (targetLabel: unknown) => `Open ${targetLabel}`,
    },
  },
  ui: {
    // src/renderer/src/components/ui/AccessSummary.tsx
    accessSummary: {
      needsCare: (subject: unknown, join: unknown) => `${subject} needs care: ${join}`,
    },
    // src/renderer/src/components/ui/AttachmentChip.tsx
    attachmentChip: {
      remove: (fullName: unknown) => `Remove ${fullName}`,
    },
    // src/renderer/src/components/ui/BoardLane.tsx
    boardLane: {
      lane: (label: unknown) => `${label} lane`,
    },
    // src/renderer/src/components/ui/CardScroller.tsx
    cardScroller: {
      scrollBack: 'Scroll back',
      scrollOn: 'Scroll on',
    },
    // src/renderer/src/components/ui/CliModelPicker.tsx
    cliModelPicker: {
      starred: 'Starred',
      provider: 'Provider',
      search: (ariaLabel: unknown) => `Search ${ariaLabel}`,
      searchModels: 'Search models…',
      contextWindow: 'Context window',
      reasoning: 'Reasoning',
      unstar: 'Unstar',
      star: 'Star',
      agentRuntime: (runtimeLabel: unknown) => `Agent runtime: ${runtimeLabel}`,
      options: (ariaLabel: unknown) => `${ariaLabel} options`,
      reasoningFor: (ariaLabel: unknown) => `Reasoning for ${ariaLabel}`,
    },
    // src/renderer/src/components/ui/CodeBlock.tsx
    codeBlock: {
      code: (languageName: unknown, filename: unknown) => `${languageName} code, ${filename}`,
      code2: (languageName: unknown) => `${languageName} code`,
      codeActions: 'Code actions',
      pasteIntoTerminal: 'Paste into terminal',
      wrapLines: 'Wrap lines',
      showSource: 'Show source',
      copyCode: 'Copy code',
      highlightingStoppedAt: 'Highlighting stopped at ',
    },
    // src/renderer/src/components/ui/CommandPalette.tsx
    commandPalette: {
      textInFiles: 'Text in files',
      commandPalette: 'CommandPalette',
      gitRefreshStatus: 'Git: Refresh status',
      gitFetchRemotes: 'Git: Fetch remotes',
      gitCommitStagedChanges: 'Git: Commit staged changes',
      gitShowDiffForThe: 'Git: Show diff for the selected file',
      gitDiscardChangesInThe: 'Git: Discard changes in the selected files',
      gitMoveTheSelectedFiles: 'Git: Move the selected files to another changelist',
      toggleFileExplorer: 'Toggle file explorer',
      fileExplorer: 'File Explorer',
      toggleCodeEditor: 'Toggle code editor',
      codeEditor: 'Code Editor',
      toggleGitPanel: 'Toggle Git panel',
      gitPanel: 'Git Panel',
      toggleBacklog: 'Toggle backlog',
      backlog: 'Backlog',
      showSubagents: 'Show subagents',
      subagents: 'Subagents',
      toggleCanvas: 'Toggle canvas',
      canvas: 'Canvas',
      showUsage: 'Show usage',
      showUsageLimits: 'Show usage limits',
      newChatIn: (folderDisplayName: unknown) => `New chat in ${folderDisplayName}`,
      newChat: 'New chat',
      goToFile: 'Go to file',
      openFile: 'Open file…',
      searchProjectContents: 'Search project contents',
      openSettings: 'Open settings',
      openRemoteConnections: 'Open remote connections',
      gitManageWorktrees: 'Git: Manage Worktrees',
      openTheGitPanel: 'Open the Git panel',
      newAgent: 'New agent…',
      startAnAgentWithAttached: (skillName: unknown) => `Start an agent with ${skillName} attached`,
      useIn: (skillName: unknown) => `Use ${skillName} in…`,
      actions: 'Actions',
      recentConversations: 'Recent conversations',
      commandPalette2: 'Command palette',
      searchIn: 'Search in',
      searchResults: 'Search results',
      working: 'Working',
      searching: 'Searching',
    },
    // src/renderer/src/components/ui/ContextMenu.tsx
    contextMenu: {
      clearColor: 'Clear color',
      highlight: (label: unknown) => `Highlight ${label}`,
      automatic: 'Automatic',
      projectColor: (label: unknown) => `Project color ${label}`,
      noColor: 'No color',
    },
    // src/renderer/src/components/ui/CursorErrorPopover.tsx
    cursorErrorPopover: {
      failed: 'Failed',
      copyError: 'Copy error',
      dismiss: 'Dismiss',
    },
    // src/renderer/src/components/ui/DefaultChip.tsx
    defaultChip: {
      default: 'Default',
    },
    // src/renderer/src/components/ui/Drawer.tsx
    drawer: {
      close: (title: unknown) => `Close ${title}`,
    },
    // src/renderer/src/components/ui/FilePreviewPane.tsx
    filePreviewPane: {
      back: 'Back',
      openInEditorTab: 'Open in editor tab',
      openInEditor: 'Open in editor',
      closePreview: 'Close preview',
    },
    // src/renderer/src/components/ui/FileTree.tsx
    fileTree: {
      collapseFolder: 'Collapse folder',
      expandFolder: 'Expand folder',
      loadingFolder: 'Loading folder',
      in: (fileName: unknown, toLowerCase: unknown, directory: unknown) =>
        `${fileName}, ${toLowerCase}, in ${directory}`,
    },
    // src/renderer/src/components/ui/FilterMenu.tsx
    filterMenu: {
      filtersActive: (ariaLabel: unknown) => `${ariaLabel} — filters active`,
    },
    // src/renderer/src/components/ui/GroupHeader.tsx
    groupHeader: {
      collapse: 'Collapse',
      expand: 'Expand',
      selectEveryItemIn: (title: unknown) => `Select every item in ${title}`,
    },
    // src/renderer/src/components/ui/HtmlPreviewCard.tsx
    htmlPreviewCard: {
      canTRenderOpenThe: (title: unknown) => `${title} — can’t render; open the file`,
      loading: 'Loading…',
      demoWonTRenderOpen: 'Demo won’t render — open to see the file',
    },
    // src/renderer/src/components/ui/InlineDiff.tsx
    inlineDiff: {
      changesIn: (path: unknown) => `Changes in ${path}`,
      openInDiffViewer: 'Open in diff viewer',
      wroteTheWholeFilePrevious: 'Wrote the whole file; previous contents not recorded.',
      openFullDiff: 'Open full diff',
      previewTimedOutOpenThe: 'Preview timed out. Open the full diff to see this change.',
    },
    // src/renderer/src/components/ui/InlineNotice.tsx
    inlineNotice: {
      showDetails: 'Show details',
    },
    // src/renderer/src/components/ui/Modal.tsx
    modal: {
      modal: 'Modal',
      close: 'Close',
    },
    // src/renderer/src/components/ui/Pager.tsx
    pager: {
      previous: 'Previous',
      next: 'Next',
      previousPage: 'Previous page',
      page: (step: unknown) => `Page ${step}`,
      nextPage: 'Next page',
    },
    // src/renderer/src/components/ui/ProviderRow.tsx
    providerRow: {
      showDetailsFor: (name: unknown) => `Show details for ${name}`,
      details: (name: unknown) => `${name} details`,
      enabled: (name: unknown) => `${name} enabled`,
    },
    // src/renderer/src/components/ui/ReasoningSelector.tsx
    reasoningSelector: {
      reasoning: 'Reasoning',
      contextWindow: 'Context window',
    },
    // src/renderer/src/components/ui/SafeMarkdown.tsx
    safeMarkdown: {
      copyLink: (url: unknown) => `Copy link: ${url}`,
    },
    // src/renderer/src/components/ui/SkillPickerPopover.tsx
    skillPickerPopover: {
      install: 'Install',
      loadingSkills: 'Loading skills…',
      unableToInstallTheSkill: 'Unable to install the skill.',
      useASkill: 'Use a skill',
      skills: 'Skills',
      searchSkills: 'Search skills…',
      searchSkills2: 'Search skills',
      manageSkills: 'Manage skills →',
    },
    // src/renderer/src/components/ui/SlidingMenu.tsx
    slidingMenu: {
      back: 'Back',
    },
    // src/renderer/src/components/ui/StatusDot.tsx
    statusDot: {
      working: 'Working',
    },
    // src/renderer/src/components/ui/Tabs.tsx
    tabs: {
      waiting: (label: unknown, badgeCount: unknown) => `${label}: ${badgeCount} waiting`,
    },
    // src/renderer/src/components/ui/TerminalReplaySkeleton.tsx
    terminalReplaySkeleton: {
      restoringTerminalHistory: 'Restoring terminal history…',
    },
    // src/renderer/src/components/ui/Toast.tsx
    toast: {
      dismiss: 'Dismiss',
      copyError: 'Copy error',
      copied: 'Copied',
      details: 'Details',
    },
    // src/renderer/src/components/ui/TourCallout.tsx
    tourCallout: {
      stepOf: (value: unknown, count: unknown, title: unknown) => `Step ${value} of ${count}: ${title}`,
      previousStep: 'Previous step',
      nextStep: 'Next step',
      thisCodeChangedAfterThe: 'This code changed after the tour was written',
      thisFileIsNoLonger: 'This file is no longer in the diff',
      theAgentThatWroteThis: 'The agent that wrote this tour has exited.',
      askANewAgent: 'Ask a new agent',
      queuedSendsWhenTheAgent: 'Queued · sends when the agent is ready',
      cancel: 'Cancel',
      askAFollowUp: 'Ask a follow-up…',
      askAboutThis: 'Ask about this…',
      askAboutStep: (value: unknown) => `Ask about step ${value}`,
      ask: 'Ask',
      asked: 'Asked — ',
      isAnsweringInItsTerminal: ' is answering in its terminal.',
      answeredInItsTerminal: ' answered in its terminal.',
      theAgentIsAnswering: 'The agent is answering',
    },
    // src/renderer/src/components/ui/TourStepList.tsx
    tourStepList: {
      tourSteps: 'Tour steps',
      fileNoLongerInThe: 'file no longer in the diff',
      codeHasChanged: 'code has changed',
      step: (value: unknown, title: unknown, value2: unknown) => `Step ${value}: ${title}${value2}`,
      tourReady: (title: unknown) => `Tour ready: ${title}`,
      notNow: 'Not now',
    },
    // src/renderer/src/components/ui/TourStrip.tsx
    tourStrip: {
      stepOf: (value: unknown, count: unknown) => `Step ${value} of ${count}`,
      tourSteps: 'Tour steps',
      agentPointsToStep: 'Agent points to step ',
      pauseTour: 'Pause tour',
      playTour: 'Play tour',
      followAgent: 'Follow agent',
      hideSteps: 'Hide steps',
      showSteps: 'Show steps',
      steps: 'Steps',
      leaveTheTour: 'Leave the tour',
    },
    // src/renderer/src/components/ui/UseSkillInAgentMenu.tsx
    useSkillInAgentMenu: {
      useInAnAgent: (skillName: unknown) => `Use ${skillName} in an agent`,
      findingRunningAgents: 'Finding running agents…',
      noRunningAgents: 'No running agents',
      newAgent: 'New agent…',
    },
  },
  usage: {
    // src/renderer/src/components/usage/UsageChart.tsx
    usageChart: {
      arrowKeysMoveBy: (title: unknown, value: unknown) => `${title}. Arrow keys move by ${value}.`,
      total: 'Total',
      noUsage: 'No usage',
    },
    // src/renderer/src/components/usage/UsageDashboard.tsx
    usageDashboard: {
      cost: 'Cost',
      tokens: 'Tokens',
      limits: 'Limits',
      usageView: 'Usage view',
      machine: 'Machine',
      allMachines: 'All machines',
      thisMachine: (label: unknown) => `${label} (this machine)`,
      period: 'Period',
      refreshUsage: 'Refresh usage',
      usage: 'Usage',
      usageCouldNotBeRead: 'Usage could not be read',
      tryAgain: 'Try again',
      readingYourAgentsSessionLogs: 'Loading usage…',
      noUsageInThisPeriod: 'No usage in this period',
      noAgentSessionsOnThis: 'No agent sessions on this machine yet',
      pickALongerPeriodTo: 'Pick a longer period to see earlier sessions.',
      usageAppearsOnceClaudeCode:
        'When Claude Code, Codex, OpenCode, Gemini or Grok runs on this machine, its usage will show here.',
      overview: 'Overview',
      byAgent: 'By agent',
      aPIEstimate: 'API estimate',
      machines: 'Machines',
      askingYourOtherMachines: 'Asking your other machines',
      usageByMachine: 'Usage by machine',
      share: 'Share',
      sessions: 'Sessions',
      cacheSavings: 'Cache savings',
      totals: 'Totals',
      breakdown: 'Breakdown',
      breakDownBy: 'Break down by',
      model: 'Model',
      usageByModel: 'Usage by model',
      unpriced: 'Unpriced',
      usageBy: (toLowerCase: unknown) => `Usage by ${toLowerCase}`,
      agents: 'Agents',
      tokens2: (usageAgentLabel: unknown, costUsd: unknown, tokens: unknown) =>
        `${usageAgentLabel}: ${costUsd} · ${tokens} tokens`,
    },
    // src/renderer/src/components/usage/usageDashboardModel.ts
    usageDashboardModel: {
      past24h: 'Past 24h',
      n7Days: '7 days',
      n30Days: '30 days',
      n90Days: '90 days',
      processedTokens: 'Processed tokens',
      cachedInput: 'Cached input',
      uncachedInput: 'Uncached input',
      cacheWrites: 'Cache writes',
      output: 'Output',
    },
    // src/renderer/src/components/usage/UsageLimitsView.tsx
    usageLimitsView: {
      noUsageLimitsReportedYet: 'No usage limits reported yet',
      theyAppearAfterASubscription:
        'When a subscription chat finishes a turn, or a Claude terminal shows its status line, its limits will show here.',
    },
  },
  utils: {
    // src/renderer/src/utils/agentBacklogLinks.ts
    agentBacklogLinks: {
      agentUnavailable: 'Agent unavailable',
      thisBacklogLinkDoesNot: 'This Backlog link does not point at a valid agent.',
      couldnTOpenThisItem: "Couldn't open this item's agent terminal. It may be closed.",
    },
    // src/renderer/src/utils/altClickLinks.ts
    altClickLinks: {
      couldNotOpenTheLink: 'Could not open the link',
    },
    // src/renderer/src/utils/attachedFiles.ts
    attachedFiles: {
      file: 'File',
    },
    // src/renderer/src/utils/backlogAgentHandoff.ts
    backlogAgentHandoff: {
      couldNotLinkBacklogItem: 'Could not link Backlog item to agent',
      handedOffToButThe: (name: unknown) => `Handed off to ${name}, but the Backlog link wasn't saved.`,
    },
    // src/renderer/src/utils/chatWorktreeRestore.ts
    chatWorktreeRestore: {
      noProjectIsRecordedFor: (folderPath: unknown) => `No project is recorded for ${folderPath}.`,
      couldNotBringBackThis: 'Could not bring back this chat’s worktree',
    },
    // src/renderer/src/utils/copyToClipboardWithToast.ts
    copyToClipboardWithToast: {
      copied: 'Copied',
      couldNotCopyToClipboard: 'Could not copy to clipboard',
    },
    // src/renderer/src/utils/feedNotifications.ts
    feedNotifications: {
      newModelFor: (clis: unknown) => `New model for ${clis}`,
      newModelsFor: (clis: unknown) => `New models for ${clis}`,
      inThePicker: (list: unknown, value: unknown) => `${list} ${value} in the picker.`,
      aPluginSourceHasUpdates: 'A plugin source has updates',
      pluginSourcesHaveUpdates: (length: unknown) => `${length} plugin sources have updates`,
      changedSinceYourLastScan: (list: unknown, value: unknown) =>
        `${list} ${value} changed since your last scan. Press Sync in Plugins to update.`,
    },
    // src/renderer/src/utils/gitConflictMarkers.ts
    gitConflictMarkers: {
      pulledVersion: 'Pulled version',
      yourStashedChanges: 'Your stashed changes',
    },
    // src/renderer/src/utils/gitStatusAppearance.ts
    gitStatusAppearance: {
      unknown: 'Unknown',
      missing: 'Missing',
      prunable: 'Prunable',
      locked: 'Locked',
      ready: 'Ready',
    },
    // src/renderer/src/utils/highlight.ts
    highlight: {
      red: 'Red',
      orange: 'Orange',
      amber: 'Amber',
      green: 'Green',
      blue: 'Blue',
      purple: 'Purple',
      pink: 'Pink',
    },
    // src/renderer/src/utils/imageFileTransfer.ts
    imageFileTransfer: {
      couldnTRead: (name: unknown) => `Couldn't read ${name}.`,
      couldnTAttach: (name: unknown, pastedPathFailure: unknown) => `Couldn't attach ${name}: ${pastedPathFailure}`,
    },
    // src/renderer/src/utils/markdown.tsx
    markdown: {
      note: 'Note',
      tip: 'Tip',
      important: 'Important',
      warning: 'Warning',
      caution: 'Caution',
      copyTable: 'Copy table',
      copyTableAs: 'Copy table as',
      copyAs: 'Copy as',
      copyAsMarkdown: 'Copy as Markdown',
      copyAsCSV: 'Copy as CSV',
      copyForASpreadsheetTSV: 'Copy for a spreadsheet (TSV)',
    },
    // src/renderer/src/utils/logEntries.ts
    logEntries: {
      error: 'Error',
      warning: 'Warning',
      info: 'Info',
      openTheLog: 'Open the log',
      copiedExtension: (name: string) => `Extension: ${name}`,
      copiedChat: (name: string) => `Chat: ${name}`,
      copiedAgent: (id: string) => `Agent: ${id}`,
      copiedSession: (id: string) => `Session: ${id}`,
      copiedLogFile: (path: string) => `Log: ${path}`,
      sourceAgents: 'Agents',
      sourceAccount: 'Account',
      sourceAgentClis: 'Agent CLIs',
      sourceFiles: 'Files',
      sourcePlugins: 'Plugins',
      sourceModels: 'Models',
      sourceExtension: 'Extension',
      sourceTerminal: 'Terminal',
      sourceUpdates: 'Updates',
      sourceChats: 'Chats',
    },
    // src/renderer/src/utils/notificationActions.ts
    notificationActions: {
      open: 'Open',
      openTheChat: 'Open the chat',
    },
    // src/renderer/src/utils/projectColor.ts
    projectColor: {
      red: 'Red',
      orange: 'Orange',
      yellow: 'Yellow',
      green: 'Green',
      cyan: 'Cyan',
      blue: 'Blue',
      violet: 'Violet',
      pink: 'Pink',
    },
    // src/renderer/src/utils/railBadges.ts
    railBadges: {
      n1ChatWantsYou: '1 chat wants you',
      chatsWantYou: (count: unknown) => `${count} chats want you`,
      n1NewInExtensions: '1 new in Extensions',
      newInExtensions: (count: unknown) => `${count} new in Extensions`,
    },
    // src/renderer/src/utils/scheduledAgentsPause.ts
    scheduledAgentsPause: {
      for1Hour: 'For 1 hour',
      untilTomorrowMorning: 'Until tomorrow morning',
      untilIResumeThem: 'Until I resume them',
      notPaused: 'Not paused',
      notResumed: 'Not resumed',
      schedulePaused: 'Schedule paused',
      scheduleResumed: 'Schedule resumed',
      nextRun: (whenWords: unknown) => `Next run ${whenWords}.`,
      runsAgainOnceScheduledAgents: 'Runs again once scheduled agents are unpaused.',
      scheduledAgentsResumed: 'Scheduled agents resumed',
      notResumed2: (join: unknown) => `Not resumed: ${join}`,
    },
    // src/renderer/src/utils/settingsUpdateBadges.ts
    settingsUpdateBadges: {
      agents: (cliDetail: unknown) => `Agents: ${cliDetail}`,
      agents2: (detail: unknown) => `Agents: ${detail}`,
      general: (toLowerCase: unknown) => `General: ${toLowerCase}`,
    },
    // src/renderer/src/utils/settledChatDeletion.ts
    settledChatDeletion: {
      delete: (title: unknown) => `Delete “${title}”?`,
      delete2: 'Delete',
      deleteSettledChats: (length: unknown) => `Delete ${length} settled chats?`,
      deleteChats: (length: unknown) => `Delete ${length} chats`,
      wasNotDeleted: (titleOf: unknown) => `“${titleOf}” was not deleted`,
      chatsWereNotDeleted: (length: unknown) => `${length} chats were not deleted`,
      deleted: (titleOf: unknown) => `Deleted “${titleOf}”`,
      deletedChats: (length: unknown) => `Deleted ${length} chats`,
    },
    // src/renderer/src/utils/skillInvocation.ts
    skillInvocation: {
      unableToInstallTheSkill: 'Unable to install the skill.',
    },
    // src/renderer/src/utils/terminalDrop.ts
    terminalDrop: {
      noCommitHashWasDropped: 'No commit hash was dropped.',
      terminalSessionIsNoLonger: 'Terminal session is no longer running.',
      noSkillWasDropped: 'No skill was dropped.',
      dropSkillsIntoATerminal: 'Drop skills into a terminal from the same workspace.',
      skillsGoToAnAgent: 'Skills go to an agent, not a plain terminal.',
      couldNotReadThisAgent: 'Could not read this agent’s skills.',
      thisAgentDoesNotRead: 'This agent does not read skills.',
      thatDropCarriedNoFile: 'No file was found in what you dropped.',
      dropFilesIntoATerminal: 'Drop files into a terminal from the same workspace.',
      noValidFilePathWas: 'No valid file path was available to drop.',
    },
    // src/renderer/src/utils/terminalLinkActions.ts
    terminalLinkActions: {
      openInBrowser: 'Open in browser',
      copyLink: 'Copy link',
      revealInFiles: 'Reveal in Files',
      copyPath: 'Copy path',
      openInEditor: 'Open in editor',
      openInPopOutWindow: 'Open in pop-out window',
      openInBacklog: 'Open in Backlog',
    },
    // src/renderer/src/utils/undeliveredPrompt.ts
    undeliveredPrompt: {
      didNotGetYourFirst: (who: unknown) => `${who} did not get your first message`,
      copyMessageGetsItBack: (reasonSentence: unknown) => `${reasonSentence} Copy message gets it back.`,
      yourMessageIsKeptInItsChat: 'Your message is kept in its chat, ready to copy.',
      yourMessageIsKeptInTheLog: 'Your message is kept in Settings ▸ Log, ready to copy.',
    },
    // src/renderer/src/utils/useSkillInAgent.ts
    useSkillInAgent: {
      theAgentTerminalDidNot: 'Could not run this skill in the agent terminal.',
      installedFor: (names: unknown) => `Installed for ${names}`,
      thatCLI: 'That CLI',
      thoseCLIs: 'Those CLIs',
      isReadyMayNeedA: (skillName: unknown, value: unknown) => `${skillName} is ready. ${value} may need a restart.`,
    },
    // src/renderer/src/utils/workspaceSnooze.ts
    workspaceSnooze: {
      in1Hour: 'In 1 hour',
      in3Hours: 'In 3 hours',
      thisEvening: 'This evening',
      tomorrow: 'Tomorrow',
      nextWeek: 'Next week',
    },
  },
  web: {
    canvas: {
      // src/renderer/src/web/canvas/webCanvasToolset.ts
      webCanvasToolset: {
        canvas: 'Canvas',
      },
    },
    // src/renderer/src/web/createWebApi.ts
    createWebApi: {
      thatLinkIsNotA: 'That link is not a web address.',
      aBrowserTabDoesNot: (protocol: unknown) => `A browser tab does not open ${protocol} links.`,
    },
    embed: {
      // src/renderer/src/web/embed/embedMain.tsx
      embedMain: {
        waitingForThisConversationS: 'Waiting for the conversation to connect…',
        openingTheConversation: 'Opening the conversation…',
      },
      // src/renderer/src/web/embed/EmbeddedConversation.tsx
      embeddedConversation: {
        thisViewIsReadOnly: 'This view is read-only.',
        thisConversationHasNoMessages: 'This conversation has no messages yet.',
        conversation: 'Conversation',
      },
    },
    // src/renderer/src/web/FolderBrowserDialog.tsx
    folderBrowserDialog: {
      chooseAFolder: 'Choose a folder',
      folderPath: 'Folder path',
      folders: 'Folders',
      gitRepository: 'Git repository',
      probablyNotAProject: 'Probably not a project',
      noFoldersHere: 'No folders here.',
      showingTheFirst1000: 'Showing the first 1,000 folders. Type a path to go further.',
      showHiddenFolders: 'Show hidden folders',
      cancel: 'Cancel',
      chooseThisFolder: 'Choose this folder',
    },
    // src/renderer/src/web/webBuildWatch.ts
    webBuildWatch: {
      studioWasUpdated: 'BuildDog was updated',
      later: 'Later',
      reload: 'Reload',
    },
  },
  workspace: {
    // src/renderer/src/components/workspace/AccountSurfaces.tsx
    accountSurfaces: {
      n1PairRequest: '1 pair request',
      pairRequests: (requestCount: unknown) => `${requestCount} pair requests`,
      // The Sessions row's meta: what runs, and apart from it what failed.
      sessionsMeta: (running: number, failed: number) =>
        [running > 0 ? `${running} running` : null, failed > 0 ? `${failed} failed` : null].filter(Boolean).join(' · '),
      // The avatar badge's accessible name, counting the same rows.
      sessionsBadge: (running: number, failed: number) =>
        [
          running > 0 ? (running === 1 ? '1 session running' : `${running} sessions running`) : null,
          failed > 0 ? (failed === 1 ? '1 session failed' : `${failed} sessions failed`) : null,
        ]
          .filter(Boolean)
          .join(', '),
      leftBehind: (count: number) => `${count} left behind`,
      playingSound: (count: number) => (count === 1 ? '1 playing sound' : `${count} playing sound`),
    },
    agentComposer: {
      // src/renderer/src/components/workspace/agentComposer/agentSpawnShared.tsx
      agentSpawnShared: {
        manual: 'Manual',
        asksBeforeEditsCommandsWeb: 'Asks before edits, commands, web and MCP tools',
        auto: 'Auto',
        editsTheWorkspaceFreelyCommands: 'Edits the workspace freely; commands and web ask first',
        bypassPermissions: 'Bypass permissions',
        neverAsksUseOnlyIn: 'Never asks. Use only in repos you trust',
        noFlag: 'No flag',
        usesTheCLISConfigured: 'Uses the CLI’s configured permissions',
      },
      // src/renderer/src/components/workspace/agentComposer/ComposerOptionsMenu.tsx
      composerOptionsMenu: {
        conversation: 'Conversation',
        terminalAgent: 'Terminal agent',
        terminal: 'Terminal',
        startAs: 'Start as',
        attachFiles: 'Attach files',
        skillsPluginsMCPs: 'Skills, plugins & MCPs',
        sideQuestion: 'Side question',
        schedule: 'Schedule',
        aPlainShellTakesNo: 'A plain shell takes no attachments or options.',
      },
      // src/renderer/src/components/workspace/agentComposer/ComposerPlusMenu.tsx
      composerPlusMenu: {
        options: 'Options',
      },
      // src/renderer/src/components/workspace/agentComposer/KnowledgeBaseMenu.tsx and KnowledgeBaseChip.tsx
      knowledgeBaseMenu: {
        knowledgeBase: 'Knowledge base',
        kinds: { folder: 'Folder', repository: 'GitHub repository', mcp: 'MCP server' },
        dontUse: "Don't use a knowledge base",
        recent: 'Recent',
        chooseFolder: 'Choose a folder…',
        folderOn: (machine: string) => `A folder on ${machine}`,
        repositoryPlaceholder: 'owner/name or a GitHub link',
        yourRepositories: 'Your repositories',
        readingRepositories: 'Reading your repositories…',
        findServer: 'Find a server',
        installed: 'Installed',
        noServers: (machine: string) => `No MCP servers are installed on ${machine}.`,
        addServer: 'Add an MCP server…',
        couldNotSet: "Couldn't set the knowledge base",
        chipLabel: (location: string) => `Knowledge base: ${location}`,
        thisComputer: 'this computer',
      },
      // src/renderer/src/components/workspace/agentComposer/ContainerMenu.tsx and ContainerChip.tsx
      containerMenu: {
        container: 'Container',
        whereThisChatRuns: 'Where this chat runs',
        chipLabel: (label: string, where: string) => `Container: ${label}, on ${where}`,
        onWhere: (where: string) => `on ${where}`,
        newContainer: 'New container…',
        newContainerTitle: 'New container',
        cloneFailed: (label: string) => `${label} is made, but the clone did not work`,
      },
      // src/renderer/src/components/workspace/agentComposer/enginePicker.tsx
      enginePicker: {
        engine: (cliLabel: unknown) => `Engine: ${cliLabel}`,
        engine2: (label: unknown, warn: unknown) => `Engine: ${label} — ${warn}`,
        engine3: (label: unknown) => `Engine: ${label}`,
        agentRuntime: 'Agent runtime',
        reasoningEffort: 'Reasoning effort',
      },
      // src/renderer/src/components/workspace/agentComposer/extensionIdeas.ts
      extensionIdeas: {
        pRReviewBadge: 'PR review badge',
        aCountOfThePRs: 'A count of the PRs waiting on you, in the top bar.',
        toolsForMyIssueTracker: 'Tools for my issue tracker',
        guardForAgentCommands: 'A guard for agents’ commands',
        refuseRiskyCommandsBefore: 'Refuse risky commands before an agent runs them.',
        releaseNotesKit: 'Release notes kit',
        aSkillAndAServerForReleaseNotes: 'A skill and an MCP server every agent can use for release notes.',
        letAnyAgentSearchAnd: 'Let any agent search and update your tracker.',
        releaseDashboard: 'Release dashboard',
        openPRsAndCIStatus: 'Open PRs and CI status across projects.',
        breakItDown: 'Break it down',
        splitABacklogItemInto: 'Split a Backlog item into smaller ones.',
        projectScratchpad: 'Project scratchpad',
        perProjectNotesThatPersist: 'Per-project notes that persist.',
        featureFlagSwitches: 'Feature flag switches',
        turnThisProjectsFlagsOnAndOff: 'Turn this project’s flags on and off.',
        explainThisFile: 'Explain this file',
        aChatThatWalksThrough: 'A chat that walks through any file.',
        envFileForm: 'Env file editor',
        editEnvFilesAsAForm: 'Open .env files as names and values.',
        secondOpinionReviewer: 'Second-opinion reviewer',
        reviewsWhatAnotherChatChanged: 'Reviews what another chat changed.',
        commitConventions: 'Commit conventions',
        aSettingsSectionForYour: 'A Settings section for your commit-message rules.',
        copyBranchLink: 'Copy branch link',
        aPaletteCommandThatCopies: 'A palette command that copies the branch URL.',
      },
      // src/renderer/src/components/workspace/agentComposer/ExtensionNameChip.tsx
      extensionNameChip: {
        namedAfterItsFolder: 'Named after its folder',
        extensionIdAndFolderName: 'Extension id and folder name',
        extensionName: 'Extension name',
        madeInChooseAnotherFolder: (folder: unknown) => `Made in ${folder} · Choose another folder`,
        inExtensions: 'in Extensions',
        newFolderChooseYourOwn: (value: unknown) => `New folder ${value} · Choose your own`,
        notChosen: 'not chosen',
        extensionFolder: (value: unknown) => `Extension folder: ${value}`,
        makeItInANew: 'Make it in a new folder instead',
      },
      // src/renderer/src/components/workspace/agentComposer/MachineScopePicker.tsx
      machineScopePicker: {
        machine: 'Machine',
        machineThisChatRunsOn: 'Machine this chat runs on',
        thisDevice: 'This device',
      },
      // src/renderer/src/components/workspace/agentComposer/newChatMachines.ts
      newChatMachines: {
        isOffline: (machine: unknown) => `${machine} is offline.`,
        refusedThisComputer: (machine: unknown) =>
          `${machine} refused this computer. Set it up again in Settings ▸ Machines.`,
        noCopyOn: (project: unknown, machine: unknown) => `No copy of ${project} on ${machine}.`,
        typeTheFullPath: (machine: unknown, example: unknown) =>
          `Type the folder's full path on ${machine}, such as ${example}.`,
      },
      // src/renderer/src/components/workspace/agentComposer/NewAgentPanel.tsx
      newAgentPanel: {
        onlyAConversationCanRunOnASchedule: 'Only a conversation can run on a schedule',
        thatMachineIsOffline: 'That machine is offline.',
        couldNotReadThisAgent: 'Could not read this agent’s launch command.',
        chooseAProject: 'Choose a project',
        schedulesOnRunInA: (machineName: unknown) => `Schedules on ${machineName} run in a project.`,
        notScheduled: 'Not scheduled',
        schedulesOnCanTTake: (machineName: unknown) =>
          `Schedules on ${machineName} can’t take attachments. Remove them.`,
        sayWhatItShouldDo: 'Say what it should do',
        eachRunStartsFromThis: 'Each run starts from this prompt.',
        pickATimeAhead: 'Pick a time ahead',
        thatTimeHasAlreadyPassed: 'That time has already passed.',
        notSaved: 'Not saved',
        aScheduledAgentStartsIts: 'A scheduled agent starts its chats in a project.',
        started: 'Started',
        didNotRun: 'Did not run',
        itsChatIsFirstUnder: 'Its chat is first under Recent runs, below.',
        schedulePaused: 'Schedule paused',
        scheduleResumed: 'Schedule resumed',
        notPaused: 'Not paused',
        notResumed: 'Not resumed',
        whichFolder: 'Which folder?',
        thatChatCannotTravelYet: "Attached files aren't supported on remote machines",
        removeTheAttachedFilesOr: 'Remove the attached files, or start this chat on this device.',
        chatNotStartedIn: (machineName: unknown) => `No chat started in ${machineName}`,
        aChatThereStartsOnItsServer:
          "Can't reach that distribution's BuildDog server from this window. Start it from the main window, or pick a terminal agent.",
        removeTheAttachedSkillsOr: 'Remove the attached skills, or start it on This PC.',
        aScheduleInWslRunsThere: (machineName: unknown) =>
          `Scheduled chats aren't supported in ${machineName} yet. Schedule on This PC, or start it now.`,
        runsInAFolderOf: (renderKeybinding: unknown) => `Runs in a folder of its own · ${renderKeybinding}`,
        runsInAFolderOf2: 'Runs in a folder of its own',
        orStartWithoutAProject: 'or start without a project',
        cancel: 'Cancel',
        whatShouldYourExtensionDo: 'What should your extension do?',
        noAgentCLIOnThis: 'No agent CLI on this machine can run as a chat.',
        noAgentCLIIsInstalled: 'No agent CLI is installed on this machine.',
        installOneThatCanRun: 'Install one that can run as a chat.',
        installOneToStartAn: 'Install one to start an agent here.',
        whatThisAgentShouldDo: 'What this agent should do',
        startAsAConversationInstead: (toLowerCase: unknown) => `Start as a conversation instead of ${toLowerCase}`,
        extension: 'Extension',
        startAPlainChatInstead: 'Start a plain chat instead',
        removeSkill: (name: unknown) => `Remove skill ${name}`,
        removeMCPServer: (name: unknown) => `Remove MCP server ${name}`,
        missedRunsWonTBe: 'Missed runs won’t be made up',
        stopsFutureRunsARunning: 'Stops future runs; a running one carries on',
        runNow: 'Run now',
        saveThePromptScheduleAnd: 'Save the prompt, schedule and settings',
        startsAChatOnce: (cliLabel: unknown, sendTimeWords: unknown) =>
          `Starts a ${cliLabel} chat once, ${sendTimeWords}`,
        startsAChatOnEach: (cliLabel: unknown) => `Starts a ${cliLabel} chat on each run`,
        openTerminal: 'Open terminal',
        startAgent: 'Start agent',
        alreadyExistsThereTheChat: ' already exists on this machine and will be used.',
        extensionIdeas: 'Extension ideas',
        startFromAnIdea: 'Start from an idea',
        thingsToTry: 'Things to try',
      },
      // src/renderer/src/components/workspace/agentComposer/NewChatCards.tsx
      newChatCards: {
        try: 'Try',
      },
      // src/renderer/src/components/workspace/agentComposer/ProjectScopePicker.tsx
      projectScopePicker: {
        couldNotCloneTheRepository: 'Could not clone the repository.',
        cloned: (value: unknown) => `Cloned ${value}`,
        couldNotCreateTheProject: 'Could not create the project.',
        created: (label: unknown) => `Created ${label}`,
        createdAndPublishedIt: (label: unknown) => `Created ${label} and published it`,
      },
      // src/renderer/src/components/workspace/agentComposer/ProjectSourceMenu.tsx
      projectSourceMenu: {
        chooseWhereToCloneIt: 'Choose where to clone it with Change… first.',
        importFromGit: 'Import from Git',
        repository: 'Repository',
        repositoryURL: 'Repository URL',
        httpsOrOwnerRepo: 'https://… or owner/repo',
        notEncryptedCodeAndAny: 'Not encrypted: code and any sign-in are sent in the clear.',
        branch: 'Branch',
        defaultBranch: 'Default branch',
        cloneInto: 'Clone into',
        changeWhereItIsCloned: (parentDir: unknown) => `${parentDir} — change where it is cloned`,
        chooseWhereToCloneIt2: 'Choose where to clone it',
        changeWhereItIsCloned2: (parentDir: unknown) => `Change where it is cloned, now ${parentDir}`,
        openIt: 'Open it',
        cancel: 'Cancel',
        project: 'Project',
        findAProject: 'Find a project',
        searchProjects2: 'Search projects',
        noMatchingProjects: 'No matching projects.',
        noProjectsYet: 'No projects yet.',
        openAFolder: 'Open a folder…',
        newProject: 'New project',
      },
      // src/renderer/src/components/workspace/agentComposer/RemoteProjectPicker.tsx
      remoteProjectPicker: {
        projectOn: (machineName: unknown) => `Project on ${machineName}`,
        searchProjects: 'Search projects…',
        searchProjectsOn: (machineName: unknown) => `Search projects on ${machineName}`,
        aFolderOn: (machineName: unknown) => `A folder on ${machineName}`,
        chooseAFolder: 'Choose a folder',
        chooseAProject: 'Choose a project',
        unavailable: 'Unavailable',
        loading: 'Loading…',
        noMatchingProjects: 'No matching projects.',
        noProjectsOpenThere: 'No projects open on that machine.',
        loadingProjects: 'Loading projects…',
      },
      schedule: {
        // src/renderer/src/components/workspace/agentComposer/schedule/SchedulePicker.tsx
        schedulePicker: {
          once: 'Once',
          daily: 'Daily',
          weekly: 'Weekly',
          monthly: 'Monthly',
          cron: 'Cron',
          noSuchDateSoIt: "Invalid date — this schedule won't run",
          thatTimeHasPassed: 'That time has passed',
          schedule: 'Schedule',
          changeScheduleNext: (words: unknown, value: unknown) => `Change schedule: ${words}, next ${value}`,
          changeTheSchedule: 'Change the schedule',
          next: (value: unknown) => `Next ${value}`,
          stopScheduling: 'Stop scheduling',
          theLastRunDidNot: 'The last run did not start: ',
          resume: 'Resume',
          howOften: 'How often',
          on: 'On',
          daysOfTheWeek: 'Days of the week',
          onDay: 'On day',
          daysOfTheMonth: 'Days of the month',
          at: 'At',
          time: '+ Time',
          whatThisScheduleDoes: 'What this schedule does',
          next2: 'Next ',
          keepingTheLastValidSchedule: 'Keeping the last valid schedule',
          yourTime: 'Your time · ',
          cronSchedule: 'Cron schedule',
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/ScheduleSlashPicker.tsx
        scheduleSlashPicker: {
          scheduleThisAgent: 'Schedule this agent',
          recent: 'Recent',
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/ScheduledRuns.tsx
        scheduledRuns: {
          recentRuns: 'Recent runs',
          working: 'Working',
          waitingOnYou: 'Waiting on you',
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/sendTime.ts
        sendTime: {
          in1Hour: 'In 1 hour',
          in3Hours: 'In 3 hours',
          in5Hours: 'In 5 hours',
          tomorrow9AM: 'Tomorrow 9 AM',
          in30Minutes: 'In 30 minutes',
          thisEvening: 'This evening',
          tomorrowMorning: 'Tomorrow morning',
          mondayMorning: 'Monday morning',
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/ScheduleMenu.tsx
        scheduleMenu: {
          sendThisMessageLater: 'Send this message later',
          startThisChatLater: 'Start this chat later',
          whenMyLimitResets: 'When my limit resets',
          whenTheLimitResets: 'When the limit resets',
          recent: 'Recent',
          custom: 'Custom…',
          customTime: 'Custom time',
          dontSchedule: "Don't schedule",
          day: 'Day',
          time: 'Time',
          repeat: 'Repeat',
          once: 'Once',
          daily: 'Daily',
          weekdays: 'Weekdays',
          weekly: 'Weekly',
          schedule: 'Schedule',
          whenItRuns: 'When it runs',
          next: (value: unknown) => `Next ${value}`,
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/SendTimeEditor.tsx
        sendTimeEditor: {
          quickTimes: 'Quick times',
          whenMyLimitResets: 'When my limit resets',
          on: 'On',
          day: 'Day',
          at: 'At',
          whenItSends: 'When it sends',
          thatTimeHasPassedPick: 'That time has passed — pick one ahead.',
          yourTime: 'Your time · ',
          donTScheduleSendAs: "Don't schedule — send as usual",
          sendAt: 'Send at',
          sendsChangeTheTime: (spoken: unknown) => `Sends ${spoken}. Change the time`,
        },
        // src/renderer/src/components/workspace/agentComposer/schedule/TimeField.tsx
        timeField: {
          timeOfDay: 'Time of day',
          remove: (clock: unknown, meridiem: unknown) => `Remove ${clock} ${meridiem}`,
        },
      },
      // src/renderer/src/components/workspace/agentComposer/SkillsAndMcpsPicker.tsx
      skillsAndMcpsPicker: {
        builtInBacklogAutomationsTerminals: 'Built-in: backlog, automations, terminals, browser',
        skills: 'Skills',
        mCPServers: 'MCP servers',
        browse: 'Browse',
        skillsAndMCPs: 'Skills and MCPs',
        show: 'Show',
        searchTheMarketplace: 'Search the marketplace…',
        searchMCPServers: 'Search MCP servers…',
        searchSkills: 'Search skills…',
        searchTheMarketplace2: 'Search the marketplace',
        searchMCPServers2: 'Search MCP servers',
        searchSkills2: 'Search skills',
        skillsAndMCPServers: 'Skills and MCP servers',
        loading: 'Loading…',
        manageExtensions: 'Manage extensions →',
        installing: 'Installing',
        adding: 'Adding',
        marketplace: 'Marketplace',
        installed: 'Installed',
        install: 'Install',
      },
      // src/renderer/src/components/workspace/agentComposer/spawnFooter.tsx
      spawnFooter: {
        permissions: 'Permissions',
      },
      // src/renderer/src/components/workspace/agentComposer/suggestionBank.ts
      suggestionBank: {
        reviewTheCodebase: 'Review the codebase',
        bugsDeadCodeAndDrift: 'Bugs, dead code, and drift between modules.',
        reviewTheLastWeekOf: 'Review the last week of commits',
        whatLandedWhatBrokeWhat: 'What landed, what broke, what is half-done.',
        auditTheUIAgainstThe: 'Audit the UI against the design system',
        driftInTokensSpacingAnd: 'Drift in tokens, spacing, and states.',
        checkTheCopyAgainstThe: 'Check the copy against the voice rules',
        oneSurfaceJudgedAgainstThe: 'One surface, judged against the voice guide.',
        findPerformanceProblems: 'Find performance problems',
        renderIPCAndStartupWith: 'Render, IPC, and startup, with the cost of each.',
        findWhatTheAppLoads: 'Find what the app loads and never uses',
        bundleWeightDeadImportsUnused: 'Bundle weight, dead imports, unused assets.',
        reviewTheAppForSecurity: 'Review the app for security holes',
        iPCFileAccessAndCredentials: 'IPC, file access, and credentials.',
        findTheUntestedPaths: 'Find the untested paths',
        whatTheTestsClaimTo: 'What the tests claim to cover vs. what runs.',
        huntFlakyTests: 'Hunt flaky tests',
        theOnesThatPassOn: 'The ones that pass on retry and hide a real race.',
        triageTheBacklog: 'Triage the backlog',
        mergeDuplicatesAndRankWhat: 'Merge duplicates and rank what comes next.',
        checkTheDocsAgainstThe: 'Check the docs against the code',
        whereTheWrittenRecordAnd: 'Where the written record and the repo disagree.',
        auditDependencies: 'Audit dependencies',
        outdatedUnusedOrDuplicatedPackages: 'Outdated, unused, or duplicated packages.',
      },
      // src/renderer/src/components/workspace/agentComposer/WorktreeChip.tsx
      worktreeChip: {
        runsInAWorktreeOf: 'Runs in a worktree of its own',
        runInAWorktreeOf: 'Run in a worktree of its own',
        runInAWorktree: 'Run in a worktree',
        worktreeNameLeaveEmptyTo: 'Worktree name (leave blank to auto-generate)',
      },
    },
    // src/renderer/src/components/workspace/AgentRevealStrip.tsx
    agentRevealStrip: {
      wantsToShowYou: ' wants to show you',
      open: 'Open',
      dismiss: 'Dismiss',
    },
    // src/renderer/src/components/workspace/AgentTabIdentityPopover.tsx
    agentTabIdentityPopover: {
      conversation: (name: unknown) => `${name} — conversation`,
    },
    // src/renderer/src/components/workspace/AppRail.tsx
    appRail: {
      appRail: 'App rail',
      home: 'Home',
      extensions: 'Extensions',
      showSidebar: 'Show sidebar',
    },
    // src/renderer/src/components/workspace/BandActions.tsx
    bandActions: {
      view: 'View',
      panels: (value: unknown) => `${value} panels`,
      toggleWorkspacePanels: 'Toggle workspace panels',
    },
    // src/renderer/src/components/workspace/ChatAppToolsMenuItems.tsx
    chatAppToolsMenuItems: {
      toolsFrom: 'Tools from ',
    },
    // src/renderer/src/components/workspace/ChatExportMenuItems.tsx
    chatExportMenuItems: {
      exportChat: 'Export chat',
    },
    // src/renderer/src/components/workspace/cliInstallRoute.tsx
    cliInstallRoute: {
      installAnAgentCLI: 'Install an agent CLI',
    },
    // src/renderer/src/components/workspace/ConversationPeekCard.tsx
    conversationPeekCard: {
      agents: 'Agents',
      agentsInThisChat: 'Agents in this chat',
      openThisAgent: '. Open this agent',
      subAgentRunning: (out: unknown, value: unknown) => `${out} sub-agent${value} running`,
      openTheAgentThatStarted: '. Open the agent that started them',
      subAgentRunning2: (out: unknown, value: unknown, value2: unknown) => `${out} sub-agent${value} running${value2}`,
      pullRequests: 'Pull requests',
      pullRequestsFromThisChat: 'Pull requests from this chat',
      servers: 'Servers',
      localServersInThisChat: 'Local servers in this chat',
      openIt: '. Open it',
      localServer: (title: unknown, address: unknown, toLowerCase: unknown, value: unknown) =>
        `Local server ${title}, ${address}, ${toLowerCase}${value}`,
      machine: 'Machine',
      branch: 'Branch',
      model: 'Model',
      context: 'Context',
    },
    // src/renderer/src/components/workspace/ConversationPeekPopover.tsx
    conversationPeekPopover: {
      conversation: (name: unknown) => `${name} — conversation`,
    },
    // src/renderer/src/components/workspace/conversationPeekRow.ts
    conversationPeekRow: {
      parked: 'Parked',
      working: 'Working',
      failed: 'Failed',
      exited: 'Exited',
      paused: 'Paused',
      idle: (idleFor: unknown) => `Idle · ${idleFor}`,
      idle2: 'Idle',
      waiting: 'Waiting',
      needsApproval: 'Needs approval',
      askedAQuestion: 'Asked a question',
    },
    // src/renderer/src/components/workspace/useExtensionsBadges.ts
    useExtensionsBadges: {
      plugins: 'Plugins',
      skills: 'Skills',
    },
    // src/renderer/src/components/workspace/extensionDoorRows.ts
    extensionDoorRows: {
      design: 'Design',
      designSummary: 'Design systems, rendered from disk',
      backlog: 'Backlog',
      backlogSummary: 'What is planned for this project',
    },
    globalSurface: {
      design: {
        // src/renderer/src/components/workspace/globalSurface/design/DesignCanvas.tsx
        designCanvas: {
          contents: (name: unknown) => `${name} contents`,
          couldNotBeRead: ' could not be read',
          someAssetsWereTooLarge: 'Some assets were too large to preview',
          thisSystemDeclaresNothingTo: 'This system declares nothing to show yet.',
          noPreviewInThisComponent: 'No preview in this component',
          couldNotBeLoaded: ' could not be loaded',
          showingOf: (value: unknown, to: unknown, total: unknown) => `Showing ${value}–${to} of ${total}`,
          in: (noun: unknown, systemName: unknown) => `${noun} in ${systemName}`,
          glyphs: (mode: unknown) => `Glyphs — ${mode}`,
          size: 'Size',
          weight: 'Weight',
          lineHeight: 'Line height',
          tracking: 'Tracking',
          space: 'Space',
          radius: 'Radius',
          shadow: 'Shadow',
          declaredButNotOnDisk: ' declared but not on disk: ',
        },
        // src/renderer/src/components/workspace/globalSurface/design/DesignGlobalSurface.tsx
        designGlobalSurface: {
          chooseAProject: 'Choose a project',
          projectThisDoorIsShowing: 'Selected project',
          design: 'Design',
          pointAtAFolder: 'Point at a folder',
          reveal: 'Reveal',
          thatFolderIsNotA: 'That folder is not a design system.',
          pointAtTheFolderThat: 'Point at the folder that holds design-system.json.',
          chooseAnotherFolder: 'Choose another folder',
          readingYourDesignSystems: 'Reading your design systems…',
          couldnTReadYourDesign: 'Couldn’t read your design system library.',
          noDesignSystemsYet: 'No design systems yet',
          cloneADesignSystemS: 'Clone a design system’s Git repo, then point at its folder to see it here.',
          selectADesignSystemTo: 'Select a design system to see it.',
          readItAgain: 'Read it again',
          rePoint: 'Change folder…',
          forget: 'Forget',
          reading: (path: unknown) => `Reading ${path}…`,
        },
        // src/renderer/src/components/workspace/globalSurface/design/DesignRail.tsx
        designRail: {
          new: (title: unknown, stateLine: unknown, newCount: unknown) => `${title} — ${stateLine} · ${newCount} new`,
          status: 'Status',
          designSystems: 'Design systems',
          newDesignSystem: 'New design system',
          searchDesignSystems: 'Search design systems…',
          searchYourDesignSystems: 'Search your design systems',
          filterDesignSystems: 'Filter design systems',
        },
        // src/renderer/src/components/workspace/globalSurface/design/designRailState.ts
        designRailState: {
          all: 'All',
          readable: 'Readable',
          needsAttention: 'Needs attention',
        },
        // src/renderer/src/components/workspace/globalSurface/design/NewDesignSystemScreen.tsx
        newDesignSystemScreen: {
          chooseAnotherFolder: 'Choose another folder',
          startFrom: (name: unknown) => `Start from ${name}`,
          startFromAnEmptySystem: 'Start from an empty system',
          specimen: (name: unknown) => `${name} specimen`,
          creating: 'Creating…',
          emptySystem: 'Empty system',
        },
      },
      extensions: {
        catalogue: {
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/catalogueSearch.ts
          catalogueSearch: {
            installed: 'Installed',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/CatalogueSurface.tsx
          catalogueSurface: {
            extensionsToShow: 'Extensions to show',
            plugins: 'Plugins',
            skills: 'Skills',
            viewAllIn: (length: unknown, label: unknown) => `View all ${length} in ${label}`,
            viewAll: 'View all',
            searchAcrossAllSources: (toLowerCase: unknown) => `Search ${toLowerCase} across all sources`,
            searchInTheOpenTab: (toLowerCase: unknown) => `Search ${toLowerCase} in the open tab`,
            back: 'Back',
            backTo: (activeTabLabel: unknown) => `Back to ${activeTabLabel}`,
            sources: (title: unknown) => `${title} sources`,
            moreSources: 'More sources',
            more: 'More',
            available: (label: unknown, updateCount: unknown, value: unknown) =>
              `${label}: ${updateCount} ${value} available`,
            updateAvailable: (label: unknown) => `${label} — update available`,
            addSource: 'Add source',
            addSkillSourceFromGitHub: 'Add skill source from GitHub…',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/catalogueTabs.ts
          catalogueTabs: {
            installed: 'Installed',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/installedGroups.ts
          installedGroups: {
            fromASourceThatIs: 'From a source that is no longer in your list',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/RecommendedSources.tsx
          recommendedSources: {
            recommendedSources: 'Recommended sources',
            thatSourceWasNotAdded: 'That source was not added.',
            addAsASource: (repo: unknown) => `Add ${repo} as a source`,
            adding: 'Adding',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/SourceTabActions.tsx
          sourceTabActions: {
            moreActionsFor: (value: unknown) => `More actions for ${value}`,
            moreActions: 'More actions',
            checkForUpdates: 'Check for updates',
            openOnGitHub: 'Open on GitHub',
            removeSource: 'Remove source',
            updateAvailable: 'An update is available. Sync to get it.',
            upToDate: 'This source is up to date.',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/catalogue/sourceStatus.ts
          sourceStatus: {
            pluginsNotRead: (unread: unknown, total: unknown) => `${unread} of ${total} plugins couldn't be read`,
            pluginsReadSoFar: (read: unknown, total: unknown) => `${read} of ${total} plugins read so far`,
            bundledCopy: 'Showing the copy bundled with this app',
            bundledCopyWhy: "The repository couldn't be read, so this list may be out of date.",
            offline: (count: number) =>
              `${count} ${count === 1 ? "wasn't" : "weren't"} read because GitHub stopped responding.`,
            rateLimitedWait: (count: number) =>
              `${count} ${count === 1 ? "wasn't" : "weren't"} read because GitHub's rate limit ran out. Sync again once it resets.`,
            rateLimitedToken: (count: number) =>
              `${count} ${count === 1 ? "wasn't" : "weren't"} read because GitHub's rate limit ran out. A GitHub token raises the limit.`,
            rateLimitedGit: (count: number) =>
              `${count} ${count === 1 ? "wasn't" : "weren't"} read because GitHub's rate limit ran out. With git installed, the limit doesn't apply.`,
            leftForSync: (count: number) => `${count} ${count === 1 ? 'is' : 'are'} left for the next sync.`,
            leftForToken: (count: number) =>
              `${count} ${count === 1 ? 'is' : 'are'} left for later syncs. Without a GitHub token, each sync reads about 20 repositories.`,
            leftForGit: (count: number) =>
              `${count} ${count === 1 ? 'is' : 'are'} left for later syncs. With git installed, one sync reads them all.`,
            unreadable: (count: number) =>
              count === 1
                ? "1 can't be read from its repository. Open it to see why."
                : `${count} can't be read from their repositories. Open one to see why.`,
            partial: (count: number) =>
              count === 1
                ? "1 is missing some files, so it can't be installed yet. Trying again usually fixes this."
                : `${count} are missing some files, so they can't be installed yet. Trying again usually fixes this.`,
            openReadsOne: 'To read one plugin now, open it.',
            details: 'Details',
            tryAgain: 'Try again',
            addAGitHubToken: 'Add a GitHub token',
          },
        },
        plugins: {
          // src/renderer/src/components/workspace/globalSurface/extensions/plugins/PluginDetailPane.tsx
          pluginDetailPane: {
            couldnTRead: (name: unknown) => `Couldn't read ${name}`,
            itsComponentsCanTBe: "Its components can't be listed",
            tryAgain: 'Try again',
            about: 'About',
            filter: (name: unknown) => `Filter ${name}`,
            filterSkillsAndServers: 'Filter skills and servers',
            skills: 'Skills',
            none: 'None',
            noSkillsMatch: 'No skills match.',
            mCPServers: 'MCP servers',
            noServersMatch: 'No servers match.',
            alsoShips: 'Also ships',
            listedNotFound: 'Listed, not found',
            commands: 'Commands',
            agents: 'Agents',
            lSPServers: 'LSP servers',
            hooks: 'Hooks',
            components: 'Components',
            whatInstallsWhere: 'What installs where',
            pluginFiles: 'Plugin files',
            aHookCommand: 'a hook command',
            hookCommands: (length: unknown) => `${length} hook commands`,
            declares: (value: unknown) => `Declares ${value}`,
            hooksRunOnYourMachine:
              'Installing here does not copy its hooks. Hooks run on your machine while the agent works, and nobody has signed or reviewed these.',
            openOnGitHub: 'Open on GitHub',
            remove: (name: unknown) => `Remove ${name}`,
            install: (name: unknown) => `Install ${name}`,
            remove2: (value: unknown) => `Remove ${value}`,
            install2: (value: unknown) => `Install ${value}`,
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/plugins/PluginsCatalogue.tsx
          pluginsCatalogue: {
            theMarketplaceIsUnavailable: 'The marketplace is unavailable.',
            builtIn: 'Built in',
            plugins: 'Plugins',
            mCPServers: 'MCP servers',
            updateAvailable: (name: unknown) => `${name} — update available`,
            detailsFor: (name: unknown) => `Details for ${name}`,
            details: 'Details',
            added: 'Added',
            open: (declaredBy: unknown) => `Open ${declaredBy}`,
            openPlugin: 'Open plugin',
            add: (name: unknown) => `Add ${name}`,
            add2: 'Add',
            dismiss: 'Dismiss',
            thatDidNotComplete: 'Action failed. Try again.',
            thatSourceWasNotAdded: 'That source was not added.',
            couldnTReadYourSources: "Couldn't read your sources",
            nothingChangedTryAgainOr: 'Nothing changed. Try again or add a source.',
            tryAgain: 'Try again',
            loadingSources: 'Loading sources…',
            readingTheMarketplace: 'Reading the marketplace…',
            itsPluginsAndMCPServers: "Its plugins and MCP servers can't be listed",
            reading: (catalogueTabLabel: unknown) => `Reading ${catalogueTabLabel}…`,
            couldnTRead: (catalogueTabLabel: unknown) => `Couldn't read ${catalogueTabLabel}`,
            itsPluginsCanTBe: "Its plugins can't be listed",
            searchAllSources: 'Search all sources',
            addAGitHubToken: 'Add a GitHub token',
            removed: (name: unknown) => `${name} removed.`,
          },
        },
        skills: {
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/AddSkillSourceModal.tsx
          addSkillSourceModal: {
            thatIsAlreadyTheTab: (name: unknown) => `That is already the ${name} tab.`,
            isBuiltInSoNothing: (repo: unknown) => `${repo} is built in, so nothing was added. Its list was refreshed.`,
            restartTheAppToUse: 'Restart the app to use skills.',
            addASourceFromA: 'Add a source from a git repository',
            ownerRepoOrAnyGit: 'owner/repo, or any git clone address',
            repository: 'Repository',
            thatRepositoryWasNotAdded: 'That repository was not added.',
            done: 'Done',
            cancel: 'Cancel',
            found: 'Found',
            plugins: 'Plugins',
            skills: 'Skills',
            mCPServers: 'MCP servers',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/SkillPage.tsx
          skillPage: {
            installed: 'Installed',
            thisProjectOnly: 'This project only',
            noDescription: 'No description',
            whatItMayRun: 'What it may run',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/SkillReader.tsx
          skillReader: {
            thisSkillListsNoFiles: 'This skill lists no files.',
            filesInThisSkill: 'Files in this skill',
            entry: 'Entry',
            couldNotBeRead: (path: unknown) => `${path} could not be read.`,
            tryAgain: 'Try again',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/SkillsCatalogue.tsx
          skillsCatalogue: {
            installed: 'Installed',
            waitForTheOtherInstall: 'Wait for the other install to finish',
            install: (name: unknown) => `Install ${name}`,
            install2: 'Install',
            dismiss: 'Dismiss',
            thatDidNotComplete: 'Action failed. Try again.',
            thatSourceWasNotAdded: 'That source was not added.',
            couldnTReadYourSkill: "Couldn't read your skill sources.",
            nothingChangedTryAgainOr: 'Nothing changed. Try again, or add a source.',
            tryAgain: 'Try again',
            loadingSkillSources: 'Loading skill sources…',
            reading: (catalogueTabLabel: unknown) => `Reading ${catalogueTabLabel}…`,
            couldnTRead: (catalogueTabLabel: unknown) => `Couldn't read ${catalogueTabLabel}.`,
            itsSkillsCanTBe: "Its skills can't be shown right now.",
            skills: 'Skills',
            searchAllSources: 'Search all sources',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/SkillsDiscover.tsx
          skillsDiscover: {
            discoverSkills: 'Discover skills',
            whatToSearchOnGitHub: 'What to search on GitHub',
            mostStarred: 'Most starred',
            search: 'Search',
            searchInsideSkillFilesOn: 'Search inside skill files on GitHub',
            whatShouldTheSkillDo: 'What should the skill do?',
            readingGitHub: 'Reading GitHub…',
            gitHubCouldNotBeReached: 'GitHub could not be reached.',
            tryAgain: 'Try again',
            starsOnlyAddAGitHub:
              'This list is sorted by stars only. Add a GitHub token to include plugin repositories.',
            nothingWasReturnedForThis: 'No skills found.',
            pluginReposFirst: 'Plugin repositories, then stars',
            searchInsideSkillFilesE: 'Search inside skill files, e.g. “extract text from PDFs”',
            typeAtLeastCharacters: (minLength: unknown) => `Type at least ${minLength} characters.`,
            searchingGitHub: 'Searching GitHub…',
            thatSearchDidNotRun: 'That search did not run.',
            resultsFor: (query: unknown) => `Results for “${query}”`,
            nothingWasReturnedForThis2: 'No skills match your search.',
            added: 'Added',
            scan: (repo: unknown) => `Scan ${repo}`,
            scan2: 'Scan',
            openOnGitHub: (repo: unknown) => `Open ${repo} on GitHub`,
            manifest: 'Manifest',
            openInOnGitHub: (path: unknown, repo: unknown) => `Open ${path} in ${repo} on GitHub`,
            needsAGitHubTokenMost: 'The Most starred list works without one.',
            addAGitHubToken: 'Add a GitHub token',
          },
          // src/renderer/src/components/workspace/globalSurface/extensions/skills/skillsSurfaceModel.ts
          skillsSurfaceModel: {
            skills: 'Skills',
          },
        },
        // src/renderer/src/components/workspace/globalSurface/extensions/UseSkillInAgentAction.tsx
        useSkillInAgentAction: {
          installAndUse: 'Install and use',
          useInAgent: 'Use in agent',
        },
      },
      // src/renderer/src/components/workspace/globalSurface/GlobalSurfaceShell.tsx
      globalSurfaceShell: {
        close: 'Close',
        list: (ariaLabel: unknown) => `${ariaLabel} list`,
        back: 'Back',
      },
      // src/renderer/src/components/workspace/globalSurface/surfaceErrorBoundary.tsx
      surfaceErrorBoundary: {
        hitAProblemAndStopped: (surfaceLabel: unknown) => `${surfaceLabel} hit a problem and stopped.`,
        reloadSurface: 'Reload surface',
        close: 'Close',
      },
      // src/renderer/src/components/workspace/globalSurface/surfaceSubstrate.tsx
      surfaceSubstrate: {
        project: 'Project',
        filter: 'Filter',
      },
    },
    // src/renderer/src/components/workspace/LocalServerMarks.tsx
    localServerMarks: {
      localServer: (title: unknown, toLowerCase: unknown, value: unknown) =>
        `Local server ${title}, ${toLowerCase}${value}`,
      localServers: (length: unknown, state: unknown) => `${length} local servers, ${state}`,
      showLocalServers: (title: unknown) => `${title}. Show local servers`,
      localServersInThisChat: 'Local servers in this chat',
    },
    // src/renderer/src/components/workspace/LocalServersMenu.tsx
    localServersMenu: {
      open: 'Open',
      openInBrowser: 'Open in browser',
      copyLink: 'Copy link',
      copyTailnetLink: 'Copy tailnet link',
      shareOnTailnet: 'Share on tailnet',
      runAgain: 'Run again',
      stop: 'Stop',
      remove: 'Remove',
      couldNotCopyTheLink: 'Could not copy the link',
      couldNotOpenTheLink: 'Could not open the link',
      run: (title: unknown) => `Run ${title}?`,
      anAgentSuggestedThisCommand: 'An agent suggested this command. It runs as you, in this folder.',
      run2: 'Run',
      sharedOnYourTailnetLink: 'Shared on your tailnet — link copied',
      couldNotShareThisServer: 'Could not share this server',
      tailscaleDidNotSayWhere: "Tailscale didn't return a URL for this shared server.",
      studioCouldNotReachTailscale: "Tailscale isn't reachable on this machine.",
      couldNotAskBeforeRunning: "Couldn't show the confirmation dialog",
      runItAgainFromThe: 'Run this command from the BuildDog window.',
      on: 'On ',
    },
    manager: {
      // src/renderer/src/components/workspace/manager/appUpdateToast.ts
      appUpdateToast: {
        later: 'Later',
        theUpdateDidNotDownload: 'The update did not download',
        restarting: 'Restarting…',
        restartToUpdate: 'Restart to update',
        updateDownloaded: 'Update downloaded',
        versionIsReadyRestartFrom: (updateVersion: unknown) =>
          `Version ${updateVersion} is ready. Restart from the update button on the rail.`,
        restartFromTheUpdateButton: 'Restart from the update button on the rail.',
        releaseNotes: 'Release notes',
        installingUpdate: 'Installing update',
        windowsAsksForAdminPermission: 'Windows asks for admin permission, then the app restarts.',
        studioWillRestartInA: 'Restarting in a moment…',
        updateNotInstalled: 'Update not installed',
      },
      // src/renderer/src/components/workspace/manager/cliUpdateToast.ts
      cliUpdateToast: {
        settings: 'Settings',
        update: 'Update',
        updating: (name: unknown) => `Updating ${name}…`,
        updatedTo: (name: unknown, trim: unknown) => `${name} updated to ${trim}`,
        didNotUpdate: (name: unknown) => `${name} did not update`,
        alreadyUpToDate: (name: unknown) => `${name} is already up to date`,
        stillOutOfDate: (name: unknown) => `${name} is still out of date`,
        updateItYourself: (name: unknown) => `Update ${name} yourself`,
        settingsHasTheCommand: 'Settings › Agents has the command to run.',
      },
      // src/renderer/src/components/workspace/manager/worktreeInstallToast.ts
      worktreeInstallToast: {
        installingDependencies: 'Installing dependencies',
        theAgentStartsAfter: (where: unknown, value: unknown) => `${where}: ${value}. The agent starts after.`,
        dependenciesInstalled: 'Dependencies installed',
        dependencyInstallCancelled: 'Dependency install cancelled',
        theAgentStartedWithoutIt: (worktreeName: unknown) =>
          `Dependencies didn't install, so the agent started without them. The next chat in ${worktreeName} will retry.`,
        dependenciesDidNotInstall: 'Dependencies did not install',
        theAgentStartedAnywayThe: (what: unknown) => `${what} The agent started anyway; the next chat will retry.`,
        theAgentOnStartedWithout: (what: unknown, branch: unknown) =>
          `${what} The agent on ${branch} started without them.`,
      },
    },
    // src/renderer/src/components/workspace/ModuleAbsenceSurfaces.tsx
    moduleAbsenceSurfaces: {
      moduleNotInstalled: 'Extension not installed',
      isTurnedOff: (label: unknown) => `${label} is turned off`,
      isnTInstalled: (label: unknown) => `${label} isn’t installed`,
      thisWorkspaceNeedsTheModule: (label: unknown) =>
        `This workspace needs the ${label} extension. Your work is safe on disk; turn the extension back on to continue.`,
      thisWorkspaceNeedsTheModule2: (label: unknown) =>
        `This workspace needs the ${label} extension. Your work is safe on disk; install the extension to continue.`,
      doorModuleNotInstalled: 'Extension not installed',
      theModuleIsTurnedOff: (label: unknown) => `The ${label} extension is turned off.`,
      theModuleIsnTInstalled: (label: unknown) => `The ${label} extension isn’t installed.`,
      findItInPlugins: 'Find it in Plugins',
    },
    newWorkspace: {
      // src/renderer/src/components/workspace/newWorkspace/DesignSystemAttachStep.tsx
      designSystemAttachStep: {
        couldNotReadTheDesign: 'Could not read the design-system library.',
        thisFolderAlreadyHasA: 'This folder already has a ',
        directoryAttachingLeavesItAs: 'directory. Attaching leaves it as is.',
        designSystemToAttach: 'Design system to attach',
        none: 'None',
        readingYourLibrary: 'Reading your library…',
        theDesignSystemLibraryCould: 'The design-system library could not be read: ',
        noDesignSystemsInYour: 'No design systems in your library yet. Browse to a bundle below.',
        browseToABundleFolder: 'Browse to a bundle folder…',
        inTheLibraryCouldNot: ' in the library could not be read and',
        notListed: ' not listed.',
        chooseADifferentFolder: 'Choose a different folder…',
      },
      // src/renderer/src/components/workspace/newWorkspace/NewProjectStep.tsx
      newProjectStep: {
        confirmTheGitHubRepository: 'Confirm the GitHub repository',
        create: 'Create ',
        repositoryOnGitHub: ' repository on GitHub?',
        goesOnYourGitHubAccount: ' goes on your GitHub account',
        withTheFirstCommitPushed: ' with the first commit pushed.',
        creating: 'Creating ',
        andPublishingIt: ' and publishing it…',
        back: 'Back',
        name: 'Name',
        projectName: 'Project name',
        makeItIn: 'Make it in',
        changeWhereItIsMade: (parentDir: unknown) => `${parentDir} — change where it is made`,
        chooseWhereToMakeIt: 'Choose where to make it',
        changeWhereItIsMade2: (parentDir: unknown) => `Change where it is made, now ${parentDir}`,
        publishToGitHub: 'Publish to GitHub',
        retry: 'Retry',
        askingGitHubWhoYouAre: 'Asking GitHub who you are…',
        owner: 'Owner',
        yourAccountOrOneOf: 'Your account, or one of: ',
        visibility: 'Visibility',
        repositoryVisibility: 'Repository visibility',
        private: 'Private',
        public: 'Public',
      },
    },
    pane: {
      browser: {
        // src/renderer/src/components/workspace/pane/browser/BrowserDeviceToolbar.tsx
        browserDeviceToolbar: {
          responsive: 'Responsive',
          device: 'Device',
          viewportWidth: 'Viewport width',
          viewportHeight: 'Viewport height',
          unlockAspectRatio: 'Unlock aspect ratio',
          lockAspectRatio: 'Lock aspect ratio',
          rotate: 'Rotate',
          rotateViewport: 'Rotate viewport',
          hideDeviceToolbar: 'Hide device toolbar',
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserErrorPage.tsx
        browserErrorPage: {
          reload: 'Reload',
        },
        // src/renderer/src/components/workspace/pane/browser/browserErrors.ts
        browserErrors: {
          thePageStoppedResponding: 'The page stopped responding',
          thisSiteCanTBe: "This site can't be reached",
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserRecordingIndicator.tsx
        browserRecordingIndicator: {
          anAgentIsRecordingThis: (elapsed: unknown) => `An agent is recording this tab: ${elapsed}`,
          recording: 'Recording ',
          stopRecordingItStopsBy: (limit: unknown) => `Stop recording (it stops by itself at ${limit})`,
          stopRecording: 'Stop recording',
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserStartPage.tsx
        browserStartPage: {
          nothingToOpenYet: 'Nothing to open yet',
          enterAURLAboveOr: 'Enter a URL above, or start a dev server to see it here.',
          localServers: 'Local servers',
          onTailnet: 'On tailnet',
          copyTheTailnetLinkFor: (port: unknown) => `Copy the tailnet link for localhost:${port}`,
          tailnetLinkCopied: 'Tailnet link copied',
          stopSharingLocalhostOnThe: (port: unknown) => `Stop sharing localhost:${port} on the tailnet`,
          shareLocalhostOnTheTailnet: (port: unknown) => `Share localhost:${port} on the tailnet`,
          localhostIsOffTheTailnet: (port: unknown) => `localhost:${port} is off the tailnet`,
          couldNotStopSharing: 'Could not stop sharing',
          sharedOnYourTailnet: 'Shared on your tailnet',
          couldNotShareThisServer: 'Could not share this server',
          recent: 'Recent',
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserTab.tsx
        browserTab: {
          theBrowserCouldNotStart: 'The browser could not start',
          theBrowserTabCouldNot: 'The browser tab could not start',
          inspectIsNotAvailableIn: 'Inspect is not available in this build',
          elementSentToTheAgent: 'Element sent to the agent',
          elementCopied: 'Element copied',
          noAgentIsFocused: 'No agent is focused',
          theFocusedAgentHasNo: 'The focused agent has no live session',
          screenshotCopied: 'Screenshot copied',
          screenshotFailed: 'Screenshot failed',
          openAProjectFolderTo: 'Open a project folder to save screenshots',
          screenshotSaved: 'Screenshot saved',
          screenshotSentToTheAgent: 'Screenshot sent to the agent',
          screenshotSavedPathCopied: 'Screenshot saved, path copied',
          anAgentIsDrivingThis: 'An agent is driving this page',
          stopInspecting: 'Stop inspecting',
          inspectElement: 'Inspect element',
          screenshot: 'Screenshot',
          copyScreenshot: 'Copy screenshot',
          saveToWorkspace: 'Save to workspace',
          sendToAgent: 'Send to agent',
          cookiesWereNotCleared: 'Cookies were not cleared',
          cookiesCleared: 'Cookies cleared',
          theCacheWasNotCleared: 'The cache was not cleared',
          cacheCleared: 'Cache cleared',
          thisTab: 'this tab',
          webPageFor: (value: unknown) => `Web page for ${value}`,
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserToolbar.tsx
        browserToolbar: {
          back: 'Back',
          forward: 'Forward',
          stop: 'Stop',
          stopLoading: 'Stop loading',
          reload: 'Reload',
          enterAURL: 'Enter a URL',
          address: 'Address',
          openInSystemBrowser: 'Open in system browser',
          loadingPage: 'Loading page',
        },
        // src/renderer/src/components/workspace/pane/browser/BrowserViewMenu.tsx
        browserViewMenu: {
          system: 'System',
          light: 'Light',
          dark: 'Dark',
          hardReload: 'Hard reload',
          focusDevTools: 'Focus DevTools',
          openDevTools: 'Open DevTools',
          openSeparateWindow: 'Open separate window',
          dockInPane: 'Dock in pane',
          floatOverWorkspace: 'Float over workspace',
          hideDeviceToolbar: 'Hide device toolbar',
          showDeviceToolbar: 'Show device toolbar',
          appearance: 'Appearance',
          zoomIn: 'Zoom in',
          zoomOut: 'Zoom out',
          resetZoom: (zoomPercent: unknown) => `Reset zoom · ${zoomPercent}%`,
          clearCookies: 'Clear cookies',
          clearCache: 'Clear cache',
          browserView: 'Browser view',
          more: 'More',
        },
        // src/renderer/src/components/workspace/pane/browser/PreviewTab.tsx
        previewTab: {
          devServer: 'Dev server',
          chooseADevServer: 'Choose a dev server',
          port: 'Port',
          open: 'Open',
          path: 'Path',
          reload: 'Reload',
          openInANewTab: 'Open in a new tab',
          refreshTheListOfDev: 'Refresh the list of dev servers',
          previewOfPort: (port: unknown) => `Preview of port ${port}`,
          preview: 'Preview',
          noAgentIsRunningA: 'No agent is running a dev server yet.',
          chooseADevServerTo: 'Choose a dev server to preview it here.',
          previewsCanTReachStudio:
            'Previews can’t reach BuildDog. Calls to localhost hit this browser’s machine, not the server; use relative URLs or the dev server’s proxy.',
          preview2: 'Preview ',
        },
        // src/renderer/src/components/workspace/pane/browser/useTailnetShares.ts
        useTailnetShares: {
          studioCouldNotReachTailscale: "Tailscale isn't reachable on this machine.",
        },
      },
      canvas: {
        // src/renderer/src/components/workspace/pane/canvas/CanvasBoardPicker.tsx
        canvasBoardPicker: {
          thisProject: 'This project',
          allBoards: 'All boards',
          theListOfBoardsCould: 'The list of boards could not be read.',
          couldNotStartTheChat: 'Could not start the chat',
          whichBoardsToList: 'Which boards to list',
          theBoardsCouldNotBe: 'The boards could not be listed',
          tryAgain: 'Try again',
          newBoardName: 'New board name',
          create: 'Create',
          cancel: 'Cancel',
          open: 'Open',
          openHere: 'Open here',
          continueInANewChat: 'Continue in a new chat',
          newBoard: 'New board',
          boards: 'Boards',
          noBoardsOnThisMachine: 'No boards on this machine yet.',
          noBoardsYet: 'No boards yet.',
          boardsOnShowUpHere: (machineName: unknown) =>
            `When you or an agent on ${machineName} makes a board, it will be listed here.`,
          boardsDrawnByAgentsOn: (machineName: unknown) =>
            `When an agent on ${machineName} draws a board, it will be listed here.`,
          boardsLiveOutsideYourRepository: 'When you or an agent makes a board, it will be listed here.',
          boardsInThisProject: 'Boards in this project',
        },
        // src/renderer/src/components/workspace/pane/canvas/canvasBoardSource.ts
        canvasBoardSource: {
          couldNotBeReached: (machineName: unknown) => `${machineName} could not be reached.`,
        },
        // src/renderer/src/components/workspace/pane/canvas/CanvasEditor.tsx
        canvasEditor: {
          switchBoard: 'Switch board…',
          revealFile: 'Reveal file',
          copyPath: 'Copy path',
          exportToFolder: 'Export to folder…',
          continueInANewChat: 'Continue in a new chat',
          anAgentIsDrawingOn: 'An agent is drawing on this board',
        },
        // src/renderer/src/components/workspace/pane/canvas/canvasExport.ts
        canvasExport: {
          boardExported: 'Board exported',
          boardExportedWithImage: (value: unknown, value2: unknown) => `Board exported with ${value} image${value2}`,
          in: (join: unknown, directory: unknown) => `${join} in ${directory}`,
        },
        // src/renderer/src/components/workspace/pane/canvas/CanvasExportDialog.tsx
        canvasExportDialog: {
          export: (boardName: unknown) => `Export ${boardName}`,
          filesToExport: 'Files to export',
          boardFile: 'Board file',
          pNGImage: 'PNG image',
          sVGImage: 'SVG image',
          theBoardWasNotExported: 'The board was not exported',
          cancel: 'Cancel',
        },
        // src/renderer/src/components/workspace/pane/canvas/CanvasFarBoard.tsx
        canvasFarBoard: {
          sentNoPictureOfThis: (machineName: unknown) => `No preview received from ${machineName} for this board.`,
          couldNotBeReached: (machineName: unknown) => `${machineName} could not be reached.`,
          couldNotStartAChat: (machineName: unknown) => `Could not start a chat on ${machineName}`,
          toChangeItContinueIn: ' To change it, continue in a new chat there.',
          boards: 'Boards',
          refresh: 'Refresh',
          continueInANewChat: 'Continue in a new chat',
          askingForThisBoard: (machineName: unknown) => `Loading board from ${machineName}…`,
          thisBoardCouldNotBe: 'This board could not be shown',
          tryAgain: 'Try again',
          theBoard: (name: unknown) => `The board ${name}`,
        },
        // src/renderer/src/components/workspace/pane/canvas/canvasPickerModel.ts
        canvasPickerModel: {
          noBoardsYet: 'No boards yet',
          showingOf: (rangeStart: unknown, rangeEnd: unknown, total: unknown) =>
            `Showing ${rangeStart}–${rangeEnd} of ${total}`,
        },
        // src/renderer/src/components/workspace/pane/canvas/CanvasTab.tsx
        canvasTab: {
          thisBoardCouldNotBe: 'This board could not be opened.',
          boardPathCopied: 'Board path copied',
          couldNotStartTheChat: 'Could not start the chat',
          thisMachine: 'this machine',
          askingAboutItsBoards: (value: unknown) => `Asking ${value} about its boards`,
          theBoardsCouldNotBe: 'The boards could not be reached',
          tryAgain: 'Try again',
          thisBoardCouldNotBe2: 'This board could not be opened',
          openingTheBoard: 'Opening the board',
          loadingTheCanvas: 'Loading the canvas',
        },
      },
      document: {
        // src/renderer/src/components/workspace/pane/document/DocumentTab.tsx
        documentTab: {
          copyMarkdown: 'Copy markdown',
          loadingDocument: 'Loading document…',
          couldnTOpenThisDocument: "Couldn't open this document.",
        },
      },
      // src/renderer/src/components/workspace/pane/FloatingPlayer.tsx
      floatingPlayer: {
        open: 'Open',
        close: 'Close',
        closeTheFloatingBoard: 'Close the floating board',
        closeTheFloatingBrowser: 'Close the floating browser',
      },
      library: {
        // src/renderer/src/components/workspace/pane/library/LibraryTab.tsx
        libraryTab: {
          all: 'All',
          fromYou: 'From you',
          fromTheAgent: 'From the agent',
          library: 'Library',
          noChatInFocus: 'No chat in focus',
          openAChatToSee: 'Open a chat to see its pictures here.',
          readingTheChat: 'Reading the chat…',
          couldnTReadThisChat: "Couldn't read this chat.",
          noPicturesYet: 'No pictures yet',
          picturesYouAttachAndScreenshots:
            'When you attach a picture or the agent takes a screenshot, it will appear here.',
          whosePictures: 'Whose pictures',
          pictures: 'Pictures',
          noPicturesFromHereYet: 'No pictures from here yet.',
          jumpToItsMessage: ', jump to its message',
          jumpToMessage: 'Jump to message',
          loadingPicture: 'Loading picture',
        },
      },
      // src/renderer/src/components/workspace/pane/paneKinds.tsx
      paneKinds: {
        browser: 'Browser',
        terminal: 'Terminal',
        files: 'Files',
        diff: 'Diff',
        git: 'Git',
        backlog: 'Backlog',
        canvas: 'Canvas',
        library: 'Library',
        document: 'Document',
        extension: 'Extension',
      },
      // src/renderer/src/components/workspace/pane/paneTabItem.tsx
      paneTabItem: {
        close: (label: unknown) => `Close ${label}`,
        shownInASeparateWindow: (label: unknown) => `${label}: shown in a separate window`,
        anAgentIsUsingThis: (label: unknown) => `${label}: an agent is using this`,
        aTourIsReady: (label: unknown) => `${label}: a tour is ready`,
      },
      panel: {
        // src/renderer/src/components/workspace/pane/panel/ChatPanel.tsx
        chatPanel: {
          thisChat: 'This chat',
          changes: 'Changes',
          changes2: (phrase: unknown) => `Changes, ${phrase}`,
          files: 'Files',
          terminal: 'Terminal',
          branch: 'Branch',
          branchInAWorktree: (branchName: unknown) => `Branch ${branchName}, in a worktree`,
          branch2: (branchName: unknown) => `Branch ${branchName}`,
          session: 'Session',
          project: 'Project',
          library: 'Library',
          canvases: 'Canvases',
        },
        // src/renderer/src/components/workspace/pane/panel/ChatPanelFactRows.tsx
        chatPanelFactRows: {
          pullRequest: 'Pull request',
          localServer: (title: unknown) => `Local server ${title}`,
          localServersFromThisConversation: 'Local servers from this conversation',
          server: 'Server',
          permissions: 'Permissions',
          tokens: 'Tokens',
        },
        // src/renderer/src/components/workspace/pane/panel/chatPanelLaneFacts.ts
        chatPanelLaneFacts: {
          setByItsParent: 'Set by its parent',
        },
        // src/renderer/src/components/workspace/pane/panel/ChatPanelOpenNow.tsx
        chatPanelOpenNow: {
          close: 'Close',
          openNow: 'Open now',
        },
        // src/renderer/src/components/workspace/pane/panel/ChatPanelSubagents.tsx
        chatPanelSubagents: {
          readOnlyItCannotChange: 'Read-only: it cannot change anything',
          readOnly: 'Read-only',
          subagents: 'Subagents',
          theMainChat: (name: unknown) => `the main chat, ${name}`,
          backTo: (value: unknown) => `Back to ${value}`,
        },
        // src/renderer/src/components/workspace/pane/panel/panelFactsFixture.tsx
        panelFactsFixture: {
          claudeCode: 'Claude Code',
          opus55: 'Opus 5.5',
        },
      },
      popout: {
        // src/renderer/src/components/workspace/pane/popout/panePopOutHost.ts
        panePopOutHost: {
          thePaneDidNotOpen: 'The pane did not open in a window',
        },
        // src/renderer/src/components/workspace/pane/popout/PanePopOutWindow.tsx
        panePopOutWindow: {
          thisWorkspaceIsNoLonger: 'This workspace is no longer open.',
          pane: (workspaceName: unknown) => `${workspaceName} pane`,
          workspacePane: 'Workspace pane',
          paneTabs: 'Pane tabs',
          openInThisWindow: 'Open in this window',
          loading: 'Loading…',
          paneTabActions: 'Pane tab actions',
          close: 'Close',
          closeOthers: 'Close others',
          closeToTheRight: 'Close to the right',
          moveToMainWindow: 'Move to main window',
        },
      },
      // src/renderer/src/components/workspace/pane/WorkspacePane.tsx
      workspacePane: {
        pane: (workspaceName: unknown) => `${workspaceName} pane`,
        workspacePane: 'Workspace pane',
        backToThePanel: 'Back to the panel',
        paneTabs: 'Pane tabs',
        popOutPane: 'Pop out pane',
        restorePane: 'Restore pane',
        maximisePane: 'Maximise pane',
        closePanel: 'Close panel',
        paneTabActions: 'Pane tab actions',
        close: 'Close',
        closeOthers: 'Close others',
        closeToTheRight: 'Close to the right',
        showWindow: 'Show window',
        bringBack: 'Bring back',
        popOut: 'Pop out',
      },
      // src/renderer/src/components/workspace/pane/WorkspacePaneBody.tsx
      workspacePaneBody: {
        panelUnavailable: 'Panel unavailable',
        itsFeatureMayBeOff:
          "This pane isn't available. Its extension may be disabled, or the tab needs to be reopened.",
        shownInASeparateWindow: 'Shown in a separate window',
        showWindow: 'Show window',
        bringBack: 'Bring back',
        loadingPane: 'Loading pane',
      },
      // src/renderer/src/components/workspace/pane/WorkspacePaneColumn.tsx
      workspacePaneColumn: {
        workspacePane: 'Workspace pane',
      },
    },
    // src/renderer/src/components/workspace/promptCacheState.ts
    promptCacheState: {
      cacheWarmLeft: (span: unknown) => `Cache warm · ${span} left`,
      theNextMessageReadsFrom: (span: unknown) => `The next message reads from cache for ${span} more.`,
      cacheExpiresIn: (span: unknown) => `Cache expires in ${span}`,
      thenTheNextMessageRe: (tokens: unknown) =>
        `Then the next message re-sends ${tokens} uncached. Compacting now is cheap.`,
      cacheExpiredAgo: (ago: unknown) => `Cache expired ${ago} ago`,
      cacheCold: 'Cache cold',
      theNextMessageReSends: (tokens: unknown) =>
        `The next message re-sends ${tokens} uncached, a compaction included. Compacting shrinks later messages.`,
      compactsByItself: 'Auto-compacts before prompt cache expires',
      autoCompactIsOn: (span: unknown) => `Cache expires in ${span}. Auto compact is on for this chat.`,
      compactsByItselfLine: (span: unknown) => `Auto-compacts before prompt cache expires · expires in ${span}`,
    },
    // src/renderer/src/components/workspace/PullRequestMark.tsx
    pullRequestMark: {
      open: 'Open',
      merged: 'Merged',
      closed: 'Closed',
      allPullRequestsInThis: (length: unknown) => `All pull requests in this chat, ${length}`,
      stopWatching: (number: unknown) => `Stop watching #${number}`,
      stopWatchingPullRequest: (number: unknown) => `Stop watching pull request ${number}`,
      allPullRequestsInThis2: (length: unknown) => `All pull requests in this chat, ${length}, and Stop watching`,
    },
    otherMachines: {
      // src/renderer/src/components/workspace/otherMachines/remoteSessionsModel.ts
      remoteSessionsModel: {
        running: 'Running',
        needsApproval: 'Needs approval',
        failed: 'Failed',
        done: 'Done',
        conversation: 'Conversation',
      },
      // src/renderer/src/components/workspace/otherMachines/remoteListFreshness.ts
      remoteListFreshness: {
        signedOut: 'Signed out',
        notConnected: 'Not connected',
        isNotRunning: (machine: unknown) => `${machine} is stopped. Connect it to refresh its chat list.`,
        outOfDate: 'Out of date',
        notAnswering: 'Offline',
        pairAgain: 'pair again',
        pairAgainWith: (machine: unknown) => `Pair again with ${machine} in Settings`,
        refusedThisDevice: (machine: unknown) => `${machine} revoked this device's pairing.`,
        shareNoProtocol: (machine: unknown) =>
          `${machine} runs an incompatible version of BuildDog. Update the older one.`,
        isNotAnswering: (machine: unknown) => `${machine} is offline.`,
        readAt: (ago: unknown) => `Showing chats last synced ${ago}.`,
        readEarlier: 'Showing previously synced chats.',
      },
    },
    // src/renderer/src/components/workspace/RootErrorBoundary.tsx
    rootErrorBoundary: {
      thisWindowStoppedDrawing: 'This window stopped drawing',
      yourChatsAndAgentsAre: 'Your chats and agents are still running. Reload to pick up where you were.',
      reloadWindow: 'Reload window',
    },
    sidebar: {
      // src/renderer/src/components/workspace/sidebar/BulkChatContextMenu.tsx
      bulkChatContextMenu: {
        actionsFor: (chats: unknown) => `Actions for ${chats}`,
        unstar: 'Unstar',
        star: 'Star',
        markFinishedChatsUnreadOn: 'Mark finished chats unread on every device',
        markUnread: 'Mark unread',
        retitleEachChatFromIts: 'Retitle each chat from its messages',
        regenerateTitles: 'Regenerate titles',
        putAwayAndStopAgents: 'Move to Settled and stop idle agents (skips busy chats)',
        settle: 'Settle',
        snooze: 'Snooze',
        snooze2: (chats: unknown) => `Snooze ${chats}`,
        hideUntilASetTime: 'Hide until a set time; skips busy chats',
        snoozeUntil: (toLowerCase: unknown, whenLabel: unknown) => `Snooze until ${toLowerCase}, ${whenLabel}`,
      },
      // src/renderer/src/components/workspace/sidebar/ChatListGroupingMenu.tsx
      chatListGroupingMenu: {
        byProject: 'By project',
        byStatus: 'By status',
        byDate: 'By date',
        allChats: 'All chats',
        groupChats: 'Group chats',
      },
      // src/renderer/src/components/workspace/sidebar/contextMenus.tsx
      contextMenus: {
        unSettle: 'Un-settle',
        working: 'Working',
        settle: 'Settle',
        wakeNow: 'Wake now',
        snooze: 'Snooze',
        snoozeUntil: 'Snooze until',
        moveToProject: 'Move to project',
        findAProject: 'Find a project',
        noProjectMatches: 'No project matches',
        noOtherProject: 'No other project',
        inAWorktree: 'In a worktree',
        elsewhere: 'Not here',
        autoSettle: 'Auto-settle',
        claudeOnly: 'Claude only',
        autoCompact: 'Auto compact',
        byDefault: '(default)',
        highlightColor: 'Highlight color',
        workspaceActions: (name: unknown) => `Workspace actions: ${name}`,
        open: 'Open',
        markUnread: 'Mark unread',
        rename: 'Rename',
        regenerateTitle: 'Regenerate title',
        newChatInProject: 'New chat in project',
        revealFolder: 'Reveal folder',
        on: (machineName: unknown) => `On ${machineName}`,
        missing: 'Missing',
        copyLinkToChat: 'Copy link to chat',
        moveToMainWindow: 'Move to Main Window',
        moveToNewWindow: 'Move to New Window',
        stopWatching: 'Stop watching #',
        deleteChat: 'Delete chat…',
        chatActionsOn: (title: unknown, machineName: unknown) => `Chat actions: ${title} on ${machineName}`,
        folderActions: (displayName: unknown) => `Folder actions: ${displayName}`,
        projectIcon: 'Project icon…',
        projectColor: 'Project color',
        forgetFolder: 'Forget folder…',
      },
      // src/renderer/src/components/workspace/sidebar/DraftsSection.tsx
      draftsSection: {
        drafts: 'Drafts',
        draftIn: (title: unknown, name: unknown) => `Draft: ${title}, in ${name}`,
        deleteDraft: 'Delete draft',
        deleteDraft2: (title: unknown) => `Delete draft: ${title}`,
      },
      // src/renderer/src/components/workspace/sidebar/ProjectIconDialog.tsx
      projectIconDialog: {
        detected: 'Detected',
        imageFile: 'Image file',
        monogram: 'Monogram',
        iconFor: (name: unknown) => `Icon for ${name}`,
        iconSource: 'Icon source',
        sVGPNGJPEGGIFWebP: 'Use an SVG, PNG, JPEG, GIF, WebP, ICO or ICNS file of up to 1 MB.',
        letters: 'Letters',
        monogramColor: 'Monogram color',
        noLogoFound: 'No logo was found in the project’s folder, so the folder icon is shown.',
        cancel: 'Cancel',
        save: 'Save',
      },
      // src/renderer/src/components/workspace/sidebar/restGesture.ts
      restGesture: {
        isStillWorking: (name: unknown) => `${name} is still working`,
        itCanBeSnoozedOnce: 'It can be snoozed once its agents finish.',
      },
      // src/renderer/src/components/workspace/sidebar/rowParts.tsx
      rowParts: {
        on: (short: unknown) => `On ${short}`,
        startedByASchedule: 'Started by a schedule',
        workingFor: 'Working for ',
        worktree: (cwd: unknown) => `Worktree · ${cwd}`,
        aWorktreeOfItsOwn: 'Dedicated Git worktree',
        on2: (branch: unknown) => `On ${branch}`,
        worktree2: ' (worktree)',
      },
      // src/renderer/src/components/workspace/sidebar/ScheduledAgentRow.tsx
      scheduledAgentRow: {
        paused: 'Paused',
        pausedWithEveryScheduledAgent: 'Paused (all scheduled agents are paused)',
        nextRun: (nextFull: unknown) => `Next run ${nextFull}`,
        runsNext: 'Runs next ',
        closeStopsTheSchedule: 'Close — stops the schedule',
        closeScheduledAgent: (title: unknown) => `Close scheduled agent: ${title}`,
        on: (name: unknown) => ` on ${name}`,
        allScheduledAgentsPaused: ' All scheduled agents paused.',
        scheduledAgentIn: (
          title: unknown,
          name: unknown,
          value: unknown,
          words: unknown,
          value2: unknown,
          value3: unknown,
        ) => `Scheduled agent: ${title}, in ${name}${value}. ${words}.${value2}${value3}`,
        scheduledAgentActions: (title: unknown) => `Scheduled agent actions: ${title}`,
        open: 'Open',
        runNow: 'Run now',
        closeSchedule: 'Close schedule',
      },
      // src/renderer/src/components/workspace/sidebar/ScheduledPauseControls.tsx
      scheduledPauseControls: {
        resumeScheduledAgents: 'Resume scheduled agents',
        pauseAllScheduledAgents: 'Pause all scheduled agents',
        resume: 'Resume',
      },
      // src/renderer/src/components/workspace/sidebar/TerminalLineView.tsx
      terminalLineView: {
        on: (machineName: unknown) => `On ${machineName}`,
        remote: (machineName: unknown) => `Remote: ${machineName}`,
        directoryRemoved: (cwd: unknown) => `Directory removed — ${cwd}`,
        directoryRemoved2: 'Directory removed',
        removed: 'Removed',
        openThisAgentSDiff: (srText: unknown) => `Open this agent\u2019s diff. ${srText}`,
        needsYourInput: 'Needs your input',
        agentWorking: 'Agent working',
        agentFailed: 'Agent failed',
      },
    },
    // src/renderer/src/components/workspace/SidebarAccountBar.tsx
    sidebarAccountBar: {
      notSignedIn: 'Not signed in',
      tryAgain: 'Try again',
      remote: 'Remote',
      sessions: 'Sessions',
      processes: 'Processes',
      signOut: 'Sign out',
      signIn: 'Sign in',
      account: 'Account',
      settings: 'Settings',
      usage: 'Usage',
      /** The signed-out menu's header: the app and the version it runs. */
      appAndVersion: (version: string | null) => (version ? `BuildDog ${version}` : 'BuildDog'),
      /** The Usage row's figure: what today has cost so far. */
      spentToday: (amount: string) => `${amount} today`,
    },
    // src/renderer/src/components/workspace/SidebarChrome.tsx
    sidebarChrome: {
      search: 'Search',
      applicationMenu: 'Application menu',
      menu: 'Menu',
    },
    // src/renderer/src/components/workspace/TabPromptPeek.tsx
    tabPromptPeek: {
      lastMessageIn: (tabLabel: unknown) => `Last message in ${tabLabel}`,
    },
    // src/renderer/src/components/workspace/terminalLines.ts
    terminalLines: {
      idle: 'Idle',
    },
    // src/renderer/src/components/workspace/ToastHost.tsx
    toastHost: {
      wantsAccess: (deviceName: unknown) => `${deviceName} wants access`,
      pairRequestFrom: (shortMachineName: unknown) => `Pair request from ${shortMachineName}`,
      answerItFromTheRemote: 'Open Remote in the top bar to respond.',
      remoteStoppedServing: 'Remote stopped serving',
      remoteIsServingAgain: 'Remote is serving again',
      machinePaired: (machineName: unknown) => `Paired with ${machineName}`,
      machineRemoved: (machineName: unknown) => `Removed ${machineName}`,
      declined: (machine: unknown) => `${machine} declined`,
      didNotAnswerInTime: (machine: unknown) => `Pairing request to ${machine} timed out`,
      pairingWithDidNotComplete: (machine: unknown) => `Pairing with ${machine} did not complete`,
      revokedThisDevice: (machineName: unknown) => `${machineName} revoked this device`,
      pairAgainFromTheMesh: 'Pair again in Settings → Remote to reconnect.',
    },
    topbar: {
      // src/renderer/src/components/workspace/topbar/RemotePopover.tsx
      remotePopover: {
        noMachinesConnected: 'No machines connected.',
        scanTheTailnetAndPair: 'Scan the tailnet and pair another machine',
        notConnectedToTailscaleNothing: 'Not connected to Tailscale — nothing to scan',
        addAMachine: 'Add a machine…',
        remoteSettings: 'Remote settings',
        couldNotRevoke: (deviceName: unknown) => `Could not revoke ${deviceName}`,
        connected: 'Connected',
        revokeMustPairAgain: (shortMachineName: unknown) => `Revoke ${shortMachineName} (must pair again)`,
        revoke: (deviceName: unknown) => `Revoke ${deviceName}`,
        couldNotCheck: (name: unknown) => `Could not check ${name}`,
        disconnected: (name: unknown) => `${name} disconnected`,
        revokeInThatMachineS: (deviceName: unknown) =>
          `Revoke “${deviceName}” in that machine's Remote settings to end this device's access.`,
        couldNotDisconnect: (name: unknown) => `Could not disconnect ${name}`,
        notConnectedToTailscale: 'Not connected to Tailscale',
        answering: 'Connected',
        revokedThere: 'Pairing revoked',
        notAnswering: 'Offline',
        checking: (name: unknown) => `Checking ${name}…`,
        checkWhetherIsAnswering: (name: unknown) => `Check connection to ${name}`,
        tookBackItsPairingAsk: (name: unknown) => `${name} revoked this pairing. Click to pair again.`,
        removeFromThisDevice: (name: unknown) => `Remove ${name} from this device`,
      },
      // src/renderer/src/components/workspace/topbar/remoteGlyph.ts
      remoteGlyph: {
        pairRequestWaiting: 'Remote — a pairing request is waiting',
        notConnectedWithError: (error: unknown) => `Remote — not connected to Tailscale. ${error}`,
        notConnected: 'Remote — not connected to Tailscale',
        oneMachineConnected: '1 machine connected',
        machinesConnected: (count: unknown) => `${count} machines connected`,
        liveDegraded: (machines: unknown) => `Remote — live · ${machines} · a machine revoked this pairing`,
        live: (machines: unknown) => `Remote — live · ${machines}`,
      },
      // src/renderer/src/components/workspace/topbar/SessionsPopover.tsx
      sessionsPopover: {
        noSessions: 'No sessions',
        starredWorkspace: 'Starred workspace',
        stopAllSessionsIn: (length: unknown, label: unknown) => `Stop all ${length} sessions in ${label}`,
        stopAll: 'Stop all',
        open: 'Open',
        pauseToFreeMemoryReopen: 'Pause to free memory; reopen to resume',
        pause: (label: unknown) => `Pause ${label}`,
        dismiss: 'Dismiss',
        stop: 'Stop',
      },
      // src/renderer/src/components/workspace/topbar/ProcessesPopover.tsx
      processesPopover: {
        nothingRunning: 'No agent processes are running',
        nothingRunningBody: 'When an agent leaves a program or browser tab open, it will be listed here.',
        notOnWindows: 'BuildDog cannot list the programs its agents start on Windows yet.',
        couldNotRead: 'Could not read this machine’s programs',
        couldNotReadBody: 'BuildDog will try again in a moment.',
        browserTabs: 'Browser tabs',
        programs: 'Programs agents started',
        chatNoLongerOpen: 'Chat no longer open',
        leftBehind: 'Left behind',
        leftBehindHint: 'The chat that started it was settled or removed, and this kept running.',
        agentIdle: 'Agent idle',
        agentIdleHint: 'Its chat is open and the agent is idle.',
        onItsOwn: 'Running on its own',
        onItsOwnHint: 'This runs apart from its agent and keeps running after the chat ends.',
        withItsAgent: 'With its agent',
        withItsAgentHint: 'Stopping it may interrupt the agent’s work.',
        playingSound: 'Playing sound',
        inView: 'On screen',
        running: (age: unknown) => `running ${age}`,
        open: (age: unknown) => `open ${age}`,
        usedAgo: (duration: unknown) => `used ${duration} ago`,
        closes: (when: unknown) => `closes ${when}`,
        moreProcesses: (count: number) => (count === 1 ? '+1 process' : `+${count} processes`),
        minutes: (count: number) => (count === 1 ? '1 minute' : `${count} minutes`),
        hours: (count: number) => (count === 1 ? '1 hour' : `${count} hours`),
        days: (count: number) => (count === 1 ? '1 day' : `${count} days`),
        stop: 'Stop',
        stopNamed: (name: unknown) => `Stop ${name}`,
        stopAllLeftBehind: 'Stop all left behind',
        stopAllLeftBehindIn: (count: unknown, label: unknown) => `Stop all ${count} left behind in ${label}`,
        stopAll: 'Stop all',
        confirmStop: (count: number) =>
          count === 1 ? 'Stop 1 program left behind?' : `Stop ${count} programs left behind?`,
        confirmStopButton: (count: number) => `Stop ${count}`,
        cancel: 'Cancel',
        notAllowed: "Process controls aren't available here",
        notAllowedBody: 'Only the owner on the host machine can list or stop running processes.',
        close: 'Close',
        closeNamed: (name: unknown) => `Close ${name}`,
        couldNotStop: (count: number) =>
          count === 1 ? 'One program could not be stopped.' : `${count} programs could not be stopped.`,
        notStoppedChanged: 'This process already exited.',
        commandTooltip: (pid: unknown, command: unknown) => `Process ${pid}: ${command}`,
        inFolder: (cwd: unknown) => `In ${cwd}`,
      },
    },
    // src/renderer/src/components/workspace/useConversationPullRequests.ts
    useConversationPullRequests: {
      pullRequestOpenedButThis: (url: unknown) =>
        `Pull request opened (${url}), but this copy of BuildDog can't record it.`,
      pullRequestOpenedButCouldn: (url: unknown, value: unknown) =>
        `Pull request opened (${url}), but couldn't record it: ${value}`,
      thisStudioCannotStopThe: 'This copy of BuildDog cannot stop the watch.',
    },
    // src/renderer/src/components/workspace/useLocalServers.ts
    useLocalServers: {
      theServerThisStudioCan: (failed: unknown) =>
        `The server ${failed}: this copy of BuildDog can't manage local servers.`,
      theServer: (failed: unknown, value: unknown) => `The server ${failed}: ${value}`,
    },
    // src/renderer/src/components/workspace/WindowControls.tsx
    windowControls: {
      windowControls: 'Window controls',
      minimize: 'Minimize',
      minimizeWindow: 'Minimize window',
      restore: 'Restore',
      maximize: 'Maximize',
      restoreWindow: 'Restore window',
      maximizeWindow: 'Maximize window',
      close: 'Close',
      closeWindow: 'Close window',
    },
    // src/renderer/src/components/workspace/workspaceAsideColumn.tsx
    workspaceAsideColumn: {
      resizePanel: (label: unknown) => `Resize ${label} panel`,
    },
    // src/renderer/src/components/workspace/WorkspaceBand.tsx
    workspaceBand: {
      openSidebar: 'Open sidebar',
      search: 'Search',
      newChat: 'New chat',
    },
    // src/renderer/src/components/workspace/WorkspaceLayout.tsx
    workspaceLayout: {
      noAgentListedYet: (machineName: unknown) => `${machineName} lists no agent in this chat yet.`,
      panelUnavailable: 'Panel unavailable',
      itsFeatureMayBeOff: "This pane isn't available. Its extension may be disabled, or the tab needs to be reopened.",
      on: (name: unknown) => `On ${name}`,
      paused: 'Paused',
      working: 'Working',
      failed: 'Failed',
      needsApproval: 'Needs approval',
      askedAQuestion: 'Asked a question',
      loadingPanel: 'Loading panel…',
      anAgentIsUsingThis: ', an agent is using this',
      unsavedChanges: 'Unsaved changes',
      terminal: (label: unknown) => `${label} terminal`,
      chat: 'Chat',
      idle: 'Idle',
      chatAgent: 'Chat agent',
      newAgent: 'New agent',
      openModuleSettings: 'Open extension settings',
      tabActions: (getName: unknown) => `Tab actions: ${getName}`,
      rename: 'Rename',
      hideTab: 'Hide tab',
      hideAll: 'Hide all',
      closeOtherTabs: 'Close other tabs',
      replayConversation: 'Replay conversation',
      continueInTerminal: 'Continue in terminal',
      color: 'Color',
    },
    // src/renderer/src/components/workspace/WorkspaceManager.tsx
    workspaceManager: {
      settings: 'Settings',
      usage: 'Usage',
      extensions: 'Extensions',
      newChatUnavailable: 'New chat unavailable',
      theSoloLayoutTemplateIs: "Couldn't create the chat because the default layout failed to load. Reload the window.",
      signInFailed: 'Sign-in failed',
      moveToNewWindowFailed: 'Move to new window failed',
      couldNotOpenExtensionLink: 'Couldn’t open that extension link',
      stoppedWithAnError: (name: unknown) => `${name} stopped with an error`,
      aChatYouStartedStopped: 'A chat you started stopped with an error',
      itIsInTheSidebar: 'Open it from the sidebar to see the error.',
      onlyAChatRunsOn: (label: unknown) => `Only a chat runs on ${label}`,
      terminalsOnlyRunOnThis: 'Terminals only run on this computer. Pick a chat engine instead.',
      couldNotStartWithoutA: 'Could not start without a project',
      couldNotCloneTheRepository: 'Could not clone the repository.',
      cloned: (newChatFolderLabel: unknown) => `Cloned ${newChatFolderLabel}`,
      selectedInNewChat: (path: unknown) => `${path} — selected in New chat.`,
      theProjectCouldNotBe: 'The project could not be created.',
      wasNotCreated: (id: unknown) => `${id} was not created`,
      theChatWasNotStarted: 'The chat was not started',
      itsFolderCouldNotBe: 'Its folder could not be made.',
      startedInTheBackground: 'Started in the background',
      open: 'Open',
      couldNotStartAChat: (machineName: unknown) => `Could not start a chat on ${machineName}`,
      chatNotStarted: 'Chat not started',
      aChatAgentInWslStartsThere: (machineName: unknown) =>
        `A chat agent in ${machineName} runs on that distribution’s own BuildDog server. Start it from New chat with ${machineName} picked, or start a terminal agent here.`,
      thatFolderIsOnAnSshMachine:
        'That folder is on an SSH machine. Connect it in Settings ▸ Machines, then pick it in New chat.',
      startedOnButNoPane: (machineName: unknown) => `Started on ${machineName}, but couldn't open the chat pane`,
      findItInTheSidebar: (title: unknown) => `Find "${title}" in the sidebar.`,
      chatStartedOn: (machineName: unknown) => `Chat started on ${machineName}`,
      in: (title: unknown, remoteWorkspaceName: unknown, value: unknown) =>
        `${title} in ${remoteWorkspaceName}${value}`,
      noOtherChatsAreWaiting: 'No other chats are waiting on you',
      noChatsAreWaitingOn: 'No chats are waiting on you',
      signInDidNotOpen: 'Sign-in did not open',
      stopTheSessionIn: (label: unknown) => `Stop the session in ${label}?`,
      stopAllSessionsIn: (length: unknown, label: unknown) => `Stop all ${length} sessions in ${label}?`,
      stopAll: 'Stop all',
      thatLinkMatchesChatsOn: 'That link matches chats on more than one machine',
      openTheChatFromThe: (join: unknown) => `Open the chat from the sidebar: ${join}.`,
      thatChatIsnTOn: "That chat isn't on this machine",
      itWasClosedHereOr: 'It was closed here, or started on another computer.',
      rail: (surfaceLabel: unknown) => `${surfaceLabel} rail`,
      loadingNewChat: 'Loading new chat',
      saved: 'Saved',
      scheduled: 'Scheduled',
      loadingSurface: 'Loading surface',
      noWorkspaceOpen: 'No workspace open',
      newChat: 'New chat',
    },
    // src/renderer/src/components/workspace/workspaceManagerHelpers.ts
    workspaceManagerHelpers: {
      agent: 'Agent',
    },
    // src/renderer/src/components/workspace/WorkspaceSidebar.tsx
    workspaceSidebar: {
      started: 'Started',
      itsChatIsInThe: 'Open the new chat from the sidebar.',
      didNotRun: 'Did not run',
      scheduledAgentClosed: 'Scheduled agent closed',
      notClosed: 'Not closed',
      itsMachineDoesNotTakeSettle: (machineName: unknown) => `${machineName} can't settle chats from here.`,
      wasNotSettled: (title: unknown) => `${title} was not settled`,
      notMarkedUnread: 'Not marked unread',
      wasNotSettled2: (name: unknown) => `${name} was not settled`,
      wasNotBroughtBack: (name: unknown) => `${name} was not brought back`,
      isStillWorking: (name: unknown) => `${name} is still working`,
      itCanBeSettledOnce: 'It can be settled once its agents finish.',
      wasNotRenamed: (name: unknown) => `${name} was not renamed`,
      thereSNothingInIt: 'Send a message first before generating a title.',
      wasNotRenamed2: (before: unknown) => `${before} was not renamed`,
      agentNotMoved: 'Agent not moved',
      alreadyHasThisAgentDrop: (name: unknown) => `${name} already has this agent. Drop it on New chat instead.`,
      chatsWereNotRenamed: (length: unknown) => `${length} chats were not renamed`,
      moreActions: 'More actions',
      chatActions: 'Chat actions',
      wakeNow: 'Wake now',
      wake: (title: unknown) => `Wake ${title}`,
      settleOnceItsAgentsFinish: 'Settle once its agents finish',
      settle: 'Settle',
      settle2: (title: unknown) => `Settle ${title}`,
      wakes: (relativeFromNow: unknown, toLocaleString: unknown) => `Wakes ${relativeFromNow} (${toLocaleString})`,
      wakesIn: 'Wakes in ',
      idle: (idleSince: unknown, toLocaleString: unknown) => `Idle ${idleSince} (${toLocaleString})`,
      idle2: 'Idle ',
      starred: 'Starred',
      rename: (title: unknown) => `Rename ${title}`,
      on: ' (on ',
      notOpenHere: ', not open here)',
      snoozed: ' (snoozed)',
      needsYourInput: ' (needs your input)',
      finishedWhileYouWereAway: ' (finished while you were away)',
      snoozed2: 'Snoozed',
      snoozedChatsIn: (displayName: unknown) => `Snoozed chats in ${displayName}`,
      scheduledAgents: 'Scheduled agents',
      scheduled: 'Scheduled',
      working: 'Working',
      chatsWorking: 'Chats working',
      chatsByStatus: 'Chats by status',
      chatsByDate: 'Chats by date',
      allChats: 'All chats',
      chatsFrom: (toLowerCase: unknown) => `Chats from ${toLowerCase}`,
      snoozedChats: 'Snoozed chats',
      remoteWorkspace: 'remote workspace',
      workspacesWithNoFolder: 'Workspaces with no folder',
      folderMissing: 'Folder missing',
      missing: 'Missing',
      folderActions: 'Folder actions',
      folderActions2: (displayName: unknown) => `Folder actions: ${displayName}`,
      workspaces: 'Workspaces',
      resizeSidebar: 'Resize sidebar',
      newChat: 'New chat',
      newScheduledAgentAllPaused: 'New scheduled agent (all paused)',
      newScheduledAgent: 'New scheduled agent',
      starredWorkspaces: 'Starred workspaces',
      forgetFolder: (folderDisplayName: unknown) => `Forget folder “${folderDisplayName}”?`,
      closesWorkspaceAndRemovesIt: (count: unknown, value: unknown) =>
        `Closes ${count} workspace${value} and removes it from recents. Files on disk are kept.`,
      cancel: 'Cancel',
      forgetFolder2: 'Forget folder',
      workspaceActions: 'Workspace actions',
      unSettle: 'Un-settle',
      unSettle2: (name: unknown) => `Un-settle ${name}`,
      wake2: (name: unknown) => `Wake ${name}`,
      settle3: (name: unknown) => `Settle ${name}`,
      watchingPullRequest: (number: unknown) => `Watching pull request #${number}`,
      justNow: 'just now',
      woke: (value: unknown) => `Woke ${value}`,
      woke2: 'Woke',
      agentsResident: ' (agents resident)',
      anAgentOpenedSomethingFor: ' (agent opened a file or preview)',
      settled: ' (settled)',
      worktreeFreedAfterMergeRestored: 'Worktree freed after merge · restored when you open the chat',
      agentWorking: 'Agent working',
      watchingPullRequest2: (watching: unknown) => `Watching pull request #${watching}`,
    },
  },
  worktree: {
    // src/renderer/src/components/worktree/WorktreeManager.tsx
    worktreeManager: {
      missingOnDisk: 'Missing on disk',
      prunable: 'Prunable',
      locked: 'Locked',
      forceRemoveWorktree: 'Force remove worktree?',
      worktree: 'Worktree ',
      hasUncommittedChangesThatWill: ' has uncommitted changes that will be lost. Type ',
      toConfirm: ' to confirm.',
      typeRemoveToConfirm: 'Type "remove" to confirm',
      forceRemove: 'Force remove',
      discardTheChanges: 'Discard the changes?',
      uncommittedChangesIn: 'Uncommitted changes in ',
      areDeletedCommitsStayThe: ' are deleted; commits stay. The worktree returns to the pool.',
      discardChanges: 'Discard changes',
      remove: (id: unknown) => `Remove ${id}?`,
      deletesTheFolderNothingUncommitted:
        "Deletes the folder; nothing uncommitted is lost. The next chat's worktree starts without dependencies.",
      remove2: 'Remove',
      releaseTheAgentLock: 'Release the agent lock?',
      isLockedByAnAgent:
        ' is locked by an agent in another BuildDog profile. Release it only if that profile no longer uses it.',
      releaseLock: 'Release lock',
      worktrees: 'Worktrees',
      worktreeListActions: 'Worktree list actions',
      refresh: 'Refresh',
      pruneStaleMetadata: 'Prune stale metadata',
      cleanUpMergedAgentWorktrees: 'Clean up merged agent worktrees',
      name: 'Name',
      branch: 'Branch',
      baseRef: 'Base ref',
      worktreeBaseRef: 'Worktree base ref',
      hEAD: 'HEAD',
      copyWorktreeincludeFiles: 'Copy .worktreeinclude files',
      cancel: 'Cancel',
      createWorktree: 'Create worktree',
      loadingWorktrees: 'Loading worktrees',
      loadingWorktrees2: 'Loading worktrees…',
      noWorktreesReportedByGit: 'No worktrees reported by Git.',
      removeFromTheWorktreePool: 'Remove from the worktree pool…',
      actionsForWorktree: (branchLabel: unknown) => `Actions for worktree ${branchLabel}`,
      revealInFileManager: 'Reveal in file manager',
      openTerminalHere: 'Open terminal here',
      openAsWorkspace: 'Open as workspace',
      releaseAgentLock: 'Release agent lock…',
      removeWorktree: 'Remove worktree',
      onlyTheDefaultCheckoutAdd:
        'This repository has only its default checkout. Add a worktree to run agents side by side.',
    },
  },
}

/** The shape every locale fills in. English is the source. */
export type Copy = typeof en
