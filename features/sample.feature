Feature: Demo test

    Scenario: Check orders submenu text
        Given I am on home page
        When I click link "listbar__orders"
        Then I see sublink text "Orders"