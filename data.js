/* ============================================================
   MINISTRY PLAN 2027 - DATA FILE (this is the only file you edit)

   HOW TO EDIT
   - Each line is one meeting. To swap a person, change the name
     between the quotes. Keep the quotes and the comma at the end.
   - Spell names exactly the same everywhere (for example "Sis Kate").
     The name list in the app is built from these names.
   - After editing, update "updated" below, then commit the change.
   - If phones still show old data, open sw.js and change
     CACHE_VERSION (for example "v1" to "v2"), then commit.

   FRIDAY line: [date, Session 1, Session 2]
   SUNDAY line: [date, Time of Dominion, GHS I, STS,
                 Intercessory Prayers, Announcement/Bible Reading/Giving,
                 Sermon + Prayer]
   Fixed parts (not listed per line): Q&A/Summary = Pastor Banjo,
   Praise Worship and GHS II/Choir Song = Choir,
   Closing = whoever preaches (Sermon + Prayer).
   ============================================================ */
window.PLAN = {
  meta: {
    title: "Ministry Plan 2027",
    subtitle: "Friday prayer meetings and Sunday services, in one place.",
    updated: "December 2026",
    contact: "Pastor Banjo"
  },

  /* Sunday service times. Edit here if a time changes. */
  times: {
    tod:  "09:30 - 10:00",
    ghs1: "10:00 - 10:10",
    sts:  "10:10 - 10:40",
    qa:   "10:40 - 10:55",
    int:  "10:55 - 11:05",
    ann:  "11:05 - 11:15",
    pw:   "11:15 - 11:35",
    ghs2: "11:35 - 11:45",
    ser:  "11:45 - 12:30",
    clo:  "12:00 - 12:35"
  },

  friday: [
    ["2027-01-01", "Sis Rose", "Pastor Banjo"],
    ["2027-01-08", "Sis Dorcas", "Sis Kate"],
    ["2027-01-15", "Sis Jackline", "Sis Sophia"],
    ["2027-01-22", "Sis Iye", "Sis Jackline"],
    ["2027-01-29", "Sis Rose", "Bro Kobi"],
    ["2027-02-05", "Sis Dorcas", "Sis Felicia"],
    ["2027-02-12", "Sis Jackline", "Sis Iye"],
    ["2027-02-19", "Sis Iye", "Sis Ife"],
    ["2027-02-26", "Sis Rose", "Sis Kate"],
    ["2027-03-05", "Sis Dorcas", "Sis Felicia"],
    ["2027-03-12", "Sis Jackline", "Sis Sophia"],
    ["2027-03-19", "Sis Iye", "Sis Jackline"],
    ["2027-03-26", "Sis Rose", "Pastor Banjo"],
    ["2027-04-02", "Sis Dorcas", "Sis Iye"],
    ["2027-04-09", "Sis Jackline", "Bro Kobi"],
    ["2027-04-16", "Sis Iye", "Sis Kate"],
    ["2027-04-23", "Sis Rose", "Sis Felicia"],
    ["2027-04-30", "Sis Dorcas", "Sis Sophia"],
    ["2027-05-07", "Sis Jackline", "Sis Felicia"],
    ["2027-05-14", "Sis Iye", "Sis Jackline"],
    ["2027-05-21", "Sis Rose", "Sis Iye"],
    ["2027-05-28", "Sis Dorcas", "Bro Kobi"],
    ["2027-06-04", "Sis Jackline", "Sis Kate"],
    ["2027-06-11", "Sis Iye", "Pastor Banjo"],
    ["2027-06-18", "Sis Rose", "Bro Kobi"],
    ["2027-06-25", "Sis Dorcas", "Sis Sophia"],
    ["2027-07-02", "Sis Jackline", "Sis Iye"],
    ["2027-07-09", "Sis Iye", "Sis Jackline"],
    ["2027-07-16", "Sis Rose", "Sis Ife"],
    ["2027-07-23", "Sis Dorcas", "Sis Kate"],
    ["2027-07-30", "Sis Jackline", "Sis Felicia"],
    ["2027-08-06", "Sis Iye", "Bro Kobi"],
    ["2027-08-13", "Sis Rose", "Sis Sophia"],
    ["2027-08-20", "Sis Dorcas", "Sis Iye"],
    ["2027-08-27", "Sis Jackline", "Sis Kate"],
    ["2027-09-03", "Sis Iye", "Sis Jackline"],
    ["2027-09-10", "Sis Rose", "Sis Kate"],
    ["2027-09-17", "Sis Dorcas", "Pastor Banjo"],
    ["2027-09-24", "Sis Jackline", "Bro Kobi"],
    ["2027-10-01", "Sis Iye", "Sis Felicia"],
    ["2027-10-08", "Sis Rose", "Sis Iye"],
    ["2027-10-15", "Sis Dorcas", "Sis Ife"],
    ["2027-10-22", "Sis Jackline", "Sis Sophia"],
    ["2027-10-29", "Sis Iye", "Sis Jackline"],
    ["2027-11-05", "Sis Rose", "Sis Felicia"],
    ["2027-11-12", "Sis Dorcas", "Bro Kobi"],
    ["2027-11-19", "Sis Jackline", "Sis Felicia"],
    ["2027-11-26", "Sis Iye", "Sis Kate"],
    ["2027-12-03", "Sis Rose", "Sis Iye"],
    ["2027-12-10", "Sis Dorcas", "Sis Sophia"],
    ["2027-12-17", "Sis Jackline", "Pastor Banjo"],
    ["2027-12-24", "Sis Iye", "Sis Jackline"],
    ["2027-12-31", "Sis Rose", "Bro Kobi"],
  ],

  sunday: [
          ["2027-01-03", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service"],
    ["2027-01-10", "Sis Felicia", "Pastor Banjo", "Sis Kate", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-01-17", "Sis Iye", "Pastor Banjo", "Bro Kobi", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-01-24", "Sis Felicia", "Pastor Banjo", "Pastor Banjo", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-01-31", "Sis Iye", "Pastor Banjo", "Bro Kobi", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-02-07", "Sis Felicia", "Pastor Banjo", "Sis Kate", "Sis Sophia", "Bro Stanley", "Bro Kobi"],
    ["2027-02-14", "Bro Kobi", "Pastor Banjo", "Pastor Banjo", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-02-21", "Sis Iye", "Pastor Banjo", "Bro Kobi", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-02-28", "Bro Kobi", "Pastor Banjo", "Pastor Banjo", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-03-07", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-03-14", "Sis Iye", "Bro Simon", "Pastor Banjo", "Sis Sophia", "Bro Stanley", "Bro Kobi"],
    ["2027-03-21", "Bro Stanley", "Pastor Banjo", "Bro Kobi", "Sis Iye", "Bro Simon", "Pastor Banjo"],
    ["2027-03-28", "Bro Kobi", "Bro Simon", "Sis Kate", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-04-04", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Jackline", "Bro Stanley", "Bro Kobi"],
    ["2027-04-11", "Sis Iye", "Bro Simon", "Bro Kobi", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-04-18", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Sophia", "Bro Simon", "Pastor Banjo"],
    ["2027-04-25", "Bro Kobi", "Bro Simon", "Pastor Banjo", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-05-02", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-05-09", "Sis Iye", "Bro Simon", "Bro Kobi", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-05-16", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Rose", "Bro Simon", "Bro Kobi"],
    ["2027-05-23", "Bro Kobi", "Pastor Banjo", "Bro Simon", "Sis Sophia", "Bro Stanley", "Pastor Banjo"],
    ["2027-05-30", "Sis Felicia", "Bro Simon", "Bro Kobi", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-06-06", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Jackline", "Bro Simon", "Pastor Banjo"],
    ["2027-06-13", "Sis Iye", "Bro Simon", "Pastor Banjo", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-06-20", "Bro Kobi", "Pastor Banjo", "Bro Simon", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-06-27", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service"],
    ["2027-07-04", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Iye", "Bro Simon", "Pastor Banjo"],
    ["2027-07-11", "Sis Iye", "Pastor Banjo", "Bro Simon", "Sis Jackline", "Bro Stanley", "Bro Kobi"],
    ["2027-07-18", "Sis Felicia", "Bro Simon", "Bro Kobi", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-07-25", "Bro Kobi", "Bro Simon", "Pastor Banjo", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-08-01", "Bro Stanley", "Pastor Banjo", "Bro Kobi", "Sis Sophia", "Bro Simon", "Pastor Banjo"],
    ["2027-08-08", "Sis Iye", "Pastor Banjo", "Bro Simon", "Sis Jackline", "Bro Stanley", "Bro Kobi"],
    ["2027-08-15", "Sis Felicia", "Bro Simon", "Bro Kobi", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-08-22", "Bro Kobi", "Pastor Banjo", "Sis Kate", "Sis Rose", "Bro Simon", "Pastor Banjo"],
    ["2027-08-29", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service"],
    ["2027-09-05", "Sis Felicia", "Bro Simon", "Bro Kobi", "Sis Sophia", "Bro Stanley", "Pastor Banjo"],
    ["2027-09-12", "Bro Kobi", "Bro Simon", "Pastor Banjo", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-09-19", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Iye", "Bro Simon", "Bro Kobi"],
    ["2027-09-26", "Bro Kobi", "Pastor Banjo", "Bro Simon", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-10-03", "Sis Iye", "Bro Simon", "Bro Kobi", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-10-10", "Bro Stanley", "Pastor Banjo", "Sis Kate", "Sis Sophia", "Bro Simon", "Pastor Banjo"],
    ["2027-10-17", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-10-24", "Bro Kobi", "Bro Simon", "Pastor Banjo", "Sis Iye", "Bro Stanley", "Pastor Banjo"],
    ["2027-10-31", "Bro Stanley", "Pastor Banjo", "Bro Kobi", "Sis Rose", "Bro Simon", "Pastor Banjo"],
    ["2027-11-07", "Sis Iye", "Bro Simon", "Sis Kate", "Sis Felicia", "Bro Stanley", "Pastor Banjo"],
    ["2027-11-14", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Sophia", "Bro Stanley", "Bro Kobi"],
    ["2027-11-21", "Sis Iye", "Bro Simon", "Bro Kobi", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],
    ["2027-11-28", "Bro Kobi", "Pastor Banjo", "Sis Kate", "Sis Iye", "Bro Simon", "Pastor Banjo"],
    ["2027-12-05", "Sis Felicia", "Pastor Banjo", "Bro Simon", "Sis Rose", "Bro Stanley", "Pastor Banjo"],
    ["2027-12-12", "Sis Iye", "Bro Simon", "Pastor Banjo", "Sis Felicia", "Bro Stanley", "Bro Kobi"],
    ["2027-12-19", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service", "Combined service"],
    ["2027-12-26", "Bro Kobi", "Bro Simon", "Sis Kate", "Sis Jackline", "Bro Stanley", "Pastor Banjo"],


  ]
};
