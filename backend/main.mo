import OrderedMap "mo:base/OrderedMap";
import Nat "mo:base/Nat";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Iter "mo:base/Iter";
import Principal "mo:base/Principal";
import Debug "mo:base/Debug";
import Array "mo:base/Array";

actor ZenChain {

  public type JournalEntry = {
    date : Int;
    productivity : Text;
    healthActivity : Text;
  };

  public type EntryInput = {
    productivity : Text;
    healthActivity : Text;
  };

  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);
  transient let natMap = OrderedMap.Make<Nat>(Nat.compare);

  var userEntries : OrderedMap.Map<Principal, OrderedMap.Map<Nat, JournalEntry>> = principalMap.empty();

  public shared ({ caller }) func createEntry(input : EntryInput) : async () {
    if (Text.size(input.productivity) == 0 or Text.size(input.healthActivity) == 0) {
      Debug.trap("Input fields cannot be empty");
    };

    let currentTime = Time.now();
    let newEntry : JournalEntry = {
      date = currentTime;
      productivity = input.productivity;
      healthActivity = input.healthActivity;
    };

    let userMap = switch (principalMap.get(userEntries, caller)) {
      case null { natMap.empty<JournalEntry>() };
      case (?existingMap) { existingMap };
    };

    let entryId = natMap.size(userMap);
    let updatedUserMap = natMap.put(userMap, entryId, newEntry);
    userEntries := principalMap.put(userEntries, caller, updatedUserMap);
  };

  public shared ({ caller }) func getEntries() : async [JournalEntry] {
    switch (principalMap.get(userEntries, caller)) {
      case null { [] };
      case (?userMap) {
        let entriesArray = Iter.toArray(natMap.vals(userMap));
        let sortedEntries = Array.sort<JournalEntry>(
          entriesArray,
          func(a, b) {
            if (a.date > b.date) { #less } else if (a.date < b.date) {
              #greater;
            } else { #equal };
          },
        );
        sortedEntries;
      };
    };
  };
};
