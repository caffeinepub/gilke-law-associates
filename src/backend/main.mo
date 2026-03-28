import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type ContactForm = {
    firstName : Text;
    lastName : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Int.compare(form1.timestamp, form2.timestamp);
    };
  };

  let contactForms = Map.empty<Principal, ContactForm>();
  let admins = List.empty<Principal>();

  // Initialize first admin as deployer
  public shared ({ caller }) func initializeAdmin() : async () {
    if (admins.isEmpty()) {
      admins.add(caller);
    } else {
      Runtime.trap("Admin already initialized.");
    };
  };

  public query ({ caller }) func isAdmin() : async Bool {
    admins.contains(caller);
  };

  public shared ({ caller }) func submitContactForm(firstName : Text, lastName : Text, email : Text, phone : Text, message : Text) : async () {
    let contactForm : ContactForm = {
      firstName;
      lastName;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactForms.add(caller, contactForm);
  };

  public query ({ caller }) func getMyContactForm() : async ContactForm {
    switch (contactForms.get(caller)) {
      case (null) { Runtime.trap("You have not submitted a contact form.") };
      case (?form) { form };
    };
  };

  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    if (not admins.contains(caller)) { Runtime.trap("Unauthorized. Only admin can view all contact forms.") };
    contactForms.values().toArray().sort();
  };

  public shared ({ caller }) func removeContactForm() : async () {
    if (not contactForms.containsKey(caller)) { Runtime.trap("You have not submitted a contact form. Remove failed.") };
    contactForms.remove(caller);
  };
};
