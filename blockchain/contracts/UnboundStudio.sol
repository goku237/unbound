// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract UnboundStudio {
    struct Content {
        address creator;
        string ipfsCID;
        uint256 price;
        bool exists;
        uint256 balance;
    }

    // contentId => Content
    mapping(bytes32 => Content) private contents;

    // contentId => user => access
    mapping(bytes32 => mapping(address => bool)) private access;

    // =========================
    // EVENTS
    // =========================
    event ContentRegistered(
        bytes32 indexed contentId,
        address indexed creator,
        uint256 price
    );

    event AccessGranted(
        bytes32 indexed contentId,
        address indexed user
    );

    event Withdrawn(
        bytes32 indexed contentId,
        address indexed creator,
        uint256 amount
    );

    // =========================
    // MODIFIERS
    // =========================
    modifier onlyCreator(bytes32 contentId) {
        require(contents[contentId].creator == msg.sender, "Not creator");
        _;
    }

    modifier contentExists(bytes32 contentId) {
        require(contents[contentId].exists, "Content not found");
        _;
    }

    // =========================
    // REGISTER CONTENT
    // =========================
    function registerContent(
        bytes32 contentId,
        string calldata ipfsCID,
        uint256 price
    ) external {
        require(!contents[contentId].exists, "Already registered");
        require(price > 0, "Price must be > 0");

        contents[contentId] = Content({
            creator: msg.sender,
            ipfsCID: ipfsCID,
            price: price,
            exists: true,
            balance: 0
        });

        emit ContentRegistered(contentId, msg.sender, price);
    }

    // =========================
    // PAY TO UNLOCK
    // =========================
    function unlock(bytes32 contentId)
        external
        payable
        contentExists(contentId)
    {
        Content storage content = contents[contentId];

        require(!access[contentId][msg.sender], "Already unlocked");
        require(msg.value == content.price, "Incorrect payment");

        access[contentId][msg.sender] = true;
        content.balance += msg.value;

        emit AccessGranted(contentId, msg.sender);
    }

    // =========================
    // CHECK ACCESS (VIEW)
    // =========================
    function hasAccess(bytes32 contentId, address user)
        external
        view
        contentExists(contentId)
        returns (bool)
    {
        return access[contentId][user];
    }

    // =========================
    // GET CONTENT INFO (VIEW)
    // =========================
    function getContent(bytes32 contentId)
        external
        view
        contentExists(contentId)
        returns (
            address creator,
            string memory ipfsCID,
            uint256 price
        )
    {
        Content storage content = contents[contentId];
        return (content.creator, content.ipfsCID, content.price);
    }

    // =========================
    // WITHDRAW FUNDS
    // =========================
    function withdraw(bytes32 contentId)
        external
        contentExists(contentId)
        onlyCreator(contentId)
    {
        Content storage content = contents[contentId];
        uint256 amount = content.balance;

        require(amount > 0, "Nothing to withdraw");

        content.balance = 0;
        payable(msg.sender).transfer(amount);

        emit Withdrawn(contentId, msg.sender, amount);
    }
}
