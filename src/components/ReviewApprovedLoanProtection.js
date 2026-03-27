import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  useWindowDimensions,
} from "react-native";
import {
  Feather,
  MaterialIcons,
  FontAwesome5,
  Ionicons,
  Entypo,
} from "@expo/vector-icons";

const logoWithText = require("../../assets/avanta_logo_with_text.png");
const logoWithoutText = require("../../assets/avanta_logo_without_text.png");

const associationInfoIcon = require("../../assets/Association Information icon.png");
const loanRequestIcon = require("../../assets/Loan Request icon.png");
const protectionBundleIcon = require("../../assets/Protection Bundle icon.png");
const thisBundleIcon = require("../../assets/This bundle icon.png");
const whatHappensIcon = require("../../assets/What happens icon.png");
const submitIcon = require("../../assets/Submit icon.png");
const applicationProgressIcon = require("../../assets/Application in Progress icon.png");
const associationLoanIcon = require("../../assets/Association Loan icon.png");

const steps = [
  { number: 1, title: "Engage &\nEducate", status: "done" },
  { number: 2, title: "Apply for\nProtected Loan", status: "active" },
  { number: 3, title: "Review\nCredit Eligibility", status: "upcoming" },
  { number: 4, title: "Review\nProtection Eligibility", status: "upcoming" },
  { number: 5, title: "Approve Loan\n& Activate Bundle", status: "upcoming" },
  { number: 6, title: "Embed Premium\n& Go Live", status: "upcoming" },
  { number: 7, title: "Submit Claim\nApplication", status: "upcoming" },
  { number: 8, title: "Review Claim\n& Pay Out", status: "upcoming" },
];

const coveredEvents = [
  { label: "Credit Life", icon: "activity" },
  { label: "Member Death", icon: "moon-outline" },
  { label: "Child Death", icon: "users" },
  { label: "Parent Death", icon: "users" },
  { label: "Hospitalization", icon: "briefcase-medical" },
];

function EventIcon({ name }) {
  if (name === "activity") {
    return <Feather name="activity" size={14} color="#5746DC" />;
  }

  if (name === "moon-outline") {
    return <Ionicons name="moon-outline" size={15} color="#5746DC" />;
  }

  if (name === "users") {
    return <Feather name="users" size={14} color="#5746DC" />;
  }

  return <FontAwesome5 name="briefcase-medical" size={12} color="#5746DC" />;
}

export default function ReviewApprovedLoanProtection() {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1180;
  const isTablet = width < 1180;
  const isMobile = width < 860;
  const isSmallMobile = width < 640;

  const timelineHorizontalInset = isDesktop ? 78 : 58;
  const circleSize = 44;
  const lineTop = 40;

  return (
    <View style={styles.page}>
      <View style={[styles.headerRow, isMobile && styles.headerRowMobile]}>
        <Image
          source={logoWithText}
          style={styles.headerLogo}
          resizeMode="contain"
        />

        <View style={styles.headerTextWrap}>
          <Text
            style={[
              styles.pageTitle,
              isMobile && styles.pageTitleMobile,
              isSmallMobile && styles.pageTitleSmall,
            ]}
          >
            Apply for Protected Loan
          </Text>

          <Text
            style={[
              styles.pageSubtitle,
              isSmallMobile && styles.pageSubtitleSmall,
            ]}
          >
            Complete the information below to submit your association&apos;s
            protected loan request for review.
          </Text>
        </View>
      </View>

      <View style={[styles.topCard, isMobile && styles.topCardMobile]}>
        <View style={styles.topCardLeft}>
          <View style={styles.initialCircle}>
            <Text style={styles.initialText}>U</Text>
          </View>

          <View style={styles.topCardTextWrap}>
            <Text
              style={[
                styles.topCardTitle,
                isSmallMobile && styles.topCardTitleMobile,
              ]}
            >
              Union des Femmes Solidaires
            </Text>

            <Text style={styles.topCardSubtitle}>
              Protected Loan Request · LN-RFC-2026-0038
            </Text>
          </View>
        </View>

        <View style={styles.progressBadge}>
          <Image
            source={applicationProgressIcon}
            style={styles.badgeIcon}
            resizeMode="contain"
          />
          <Text style={styles.progressBadgeText}>Application in Progress</Text>
        </View>
      </View>

      <View style={styles.timelineCard}>
        {!isMobile && (
          <>
            <View
              style={[
                styles.timelineTrackBase,
                {
                  left: timelineHorizontalInset,
                  right: timelineHorizontalInset,
                  top: lineTop,
                },
              ]}
            />

            <View
              style={[
                styles.timelineTrackTeal,
                {
                  left: timelineHorizontalInset,
                  top: lineTop,
                },
              ]}
            />

            <View
              style={[
                styles.timelineTrackBlue,
                {
                  top: lineTop,
                },
              ]}
            />

            <View
              style={[
                styles.timelineLeftMask,
                {
                  left: timelineHorizontalInset - 3,
                  top: lineTop - 2,
                },
              ]}
            />
          </>
        )}

        <View style={[styles.stepsRow, isMobile && styles.stepsRowWrap]}>
          {steps.map((step) => {
            const isDone = step.status === "done";
            const isActive = step.status === "active";

            return (
              <View
                key={step.number}
                style={[styles.stepItem, isMobile && styles.stepItemMobile]}
              >
                <View
                  style={[
                    styles.stepCircle,
                    {
                      width: circleSize,
                      height: circleSize,
                      borderRadius: circleSize / 2,
                    },
                    isDone && styles.stepCircleDone,
                    isActive && styles.stepCircleActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepCircleText,
                      (isDone || isActive) && styles.stepCircleTextWhite,
                    ]}
                  >
                    {isDone ? "✓" : step.number}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.stepLabel,
                    (isDone || isActive) && styles.stepLabelBold,
                    isActive && styles.stepLabelActive,
                  ]}
                >
                  {step.title}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={[styles.contentRow, isTablet && styles.contentRowStacked]}>
        <View style={styles.leftColumn}>
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionIconBox}>
                <Image
                  source={associationInfoIcon}
                  style={styles.sectionAssetIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.sectionHeaderTextWrap}>
                <Text style={styles.sectionTitle}>Association Information</Text>
                <Text style={styles.sectionSubtitle}>
                  Provide the main details of the association and the primary
                  contact responsible for this request.
                </Text>
              </View>
            </View>

            <>
              <View
                style={[
                  styles.associationTopRow,
                  isMobile && styles.associationTopRowMobile,
                ]}
              >
                <View style={styles.associationFieldName}>
                  <Text style={styles.fieldLabel}>Association Name</Text>
                  <View style={styles.inputBox}>
                    <Text
                      style={styles.inputText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      Union des Femmes Solidaires
                    </Text>
                  </View>
                </View>

                <View style={styles.associationFieldReference}>
                  <Text style={styles.fieldLabel}>
                    Association Reference / Registration Number
                  </Text>
                  <View style={styles.inputBox}>
                    <Text
                      style={styles.inputText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      LN-RFC-2026-0038
                    </Text>
                  </View>
                </View>

                <View style={styles.associationFieldContactName}>
                  <Text style={styles.fieldLabel}>Primary Contact Name</Text>
                  <View style={styles.inputBox}>
                    <Text
                      style={styles.inputText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      Marie Claire Ngo
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={[
                  styles.associationBottomRow,
                  isMobile && styles.associationBottomRowMobile,
                ]}
              >
                <View style={styles.associationFieldPhone}>
                  <Text style={styles.fieldLabel}>Primary Contact Phone</Text>
                  <View style={styles.inputBoxRow}>
                    <Text style={styles.flag}>🇨🇲</Text>
                    <Text
                      style={[styles.inputText, styles.phoneText]}
                      numberOfLines={1}
                    >
                      +237 6 98 76 54 321
                    </Text>
                  </View>
                </View>

                <View style={styles.associationFieldEmail}>
                  <Text style={styles.fieldLabel}>Email Address</Text>
                  <View style={styles.inputBox}>
                    <Text
                      style={styles.inputText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      marieclaire.ngo@uf-solidaires.org
                    </Text>
                  </View>
                </View>
              </View>
            </>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <View style={[styles.sectionIconBox, styles.greenTint]}>
                <Image
                  source={loanRequestIcon}
                  style={styles.sectionAssetIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.sectionHeaderTextWrap}>
                <Text style={styles.sectionTitle}>Loan Request Details</Text>
                <Text style={styles.sectionSubtitle}>
                  Enter the details of the loan request approved or initiated
                  with your partner institution.
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.loanFieldsRow,
                isMobile && styles.loanFieldsRowMobile,
              ]}
            >
              <View style={[styles.loanFieldWide, isMobile && styles.fullWidth]}>
                <Text style={styles.fieldLabel}>Partner Institution</Text>
                <View style={styles.inputBoxSelect}>
                  <Text style={[styles.inputText, { flex: 1 }]}>
                    Renaprov Finance Cameroon
                  </Text>
                  <Feather name="chevron-down" size={18} color="#6D7892" />
                </View>
              </View>

              <View style={[styles.loanFieldAmount, isMobile && styles.fullWidth]}>
                <Text style={styles.fieldLabel}>Requested Loan Amount</Text>
                <View style={styles.combinedField}>
                  <View style={styles.combinedFieldLeft}>
                    <Text style={styles.inputText}>25,000,000</Text>
                  </View>
                  <View style={styles.combinedFieldRight}>
                    <Text style={styles.combinedFieldRightText}>FCFA</Text>
                  </View>
                </View>
              </View>

              <View style={[styles.loanFieldNarrow, isMobile && styles.fullWidth]}>
                <Text style={styles.fieldLabel}>Loan Term</Text>
                <View style={styles.inputBoxSelect}>
                  <Text style={[styles.inputText, { flex: 1 }]}>12 months</Text>
                  <Feather name="chevron-down" size={18} color="#6D7892" />
                </View>
              </View>

              <View style={[styles.loanFieldNarrow, isMobile && styles.fullWidth]}>
                <Text style={styles.fieldLabel}>Repayment Frequency</Text>
                <View style={styles.inputBoxSelect}>
                  <Text style={[styles.inputText, { flex: 1 }]}>Monthly</Text>
                  <Feather name="chevron-down" size={18} color="#6D7892" />
                </View>
              </View>
            </View>
          </View>

         <View style={styles.sectionCard}>
  <View style={styles.sectionHeaderRow}>
    <View style={[styles.sectionIconBox, styles.purpleTint]}>
      <Image
        source={protectionBundleIcon}
        style={styles.sectionAssetIcon}
        resizeMode="contain"
      />
    </View>

    <View style={styles.sectionHeaderTextWrap}>
      <Text style={styles.sectionTitle}>Protection Bundle</Text>
      <Text style={styles.sectionSubtitle}>
        Select the protection bundle linked to this loan request.
      </Text>
    </View>
  </View>

  <View
    style={[
      styles.bundleMainRow,
      isMobile && styles.bundleMainRowMobile,
    ]}
  >
    <View style={styles.bundleLeftColumn}>
      <View style={styles.bundleProtectionFieldFull}>
        <Text style={styles.fieldLabel}>Protection Bundle</Text>
        <View style={styles.inputBoxSelect}>
          <Text
            style={[styles.inputText, { flex: 1 }]}
            numberOfLines={1}
          >
            Association Loan Protection Bundle
          </Text>
          <Feather name="chevron-down" size={18} color="#6D7892" />
        </View>
      </View>

      <View style={styles.bundleCountFieldUnder}>
        <Text style={styles.fieldLabel}>Covered Member Count</Text>
        <View style={styles.combinedField}>
          <View style={styles.combinedFieldLeft}>
            <Text style={styles.inputText}>120</Text>
          </View>
          <View style={styles.combinedFieldRight}>
            <Text style={styles.combinedFieldRightText}>Members</Text>
          </View>
        </View>
      </View>
    </View>

    <View style={styles.bundleRightColumn}>
      <View style={styles.bundleInfoBanner}>
        <View style={styles.bundleInfoHeader}>
          <Image
            source={thisBundleIcon}
            style={styles.inlineAssetIcon}
            resizeMode="contain"
          />
          <Text style={styles.bundleInfoTitle}>
            This bundle will be reviewed by Avanta before activation.
          </Text>
        </View>

        <Text style={styles.bundleInfoSubtitle}>
          Coverage is subject to eligibility review and approval.
        </Text>
      </View>

      <View style={styles.bundleEventsCard}>
        <Text style={styles.eventsTitle}>Included Covered Events</Text>

        <View style={styles.eventsWrap}>
          {coveredEvents.map((item) => (
            <View key={item.label} style={styles.eventPill}>
              <EventIcon name={item.icon} />
              <Text style={styles.eventPillText}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  </View>
</View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeaderRow}>
              <View style={[styles.sectionIconBox, styles.confirmTint]}>
                <MaterialIcons name="check" size={24} color="#18A18C" />
              </View>

              <View style={styles.sectionHeaderTextWrap}>
                <Text style={styles.sectionTitle}>Confirmations</Text>
                <Text style={styles.sectionSubtitle}>
                  Please confirm the following before submitting your request.
                </Text>
              </View>
            </View>

            <View style={styles.confirmationList}>
              {[
                "The information provided is accurate and complete",
                "The association is authorized to submit this protected loan request",
                "Additional documents may be requested during the review process",
                "I understand that protection is not active until eligibility is approved and activation is confirmed",
              ].map((item) => (
                <View key={item} style={styles.confirmationItem}>
                  <MaterialIcons
                    name="check-box"
                    size={20}
                    color="#1F66D1"
                    style={styles.confirmationCheck}
                  />
                  <Text style={styles.confirmationText}>{item}</Text>
                </View>
              ))}
            </View>

            <View
              style={[
                styles.actionsRow,
                isSmallMobile && styles.actionsRowMobile,
              ]}
            >
              <TouchableOpacity
                style={[
                  styles.secondaryButton,
                  isSmallMobile && styles.fullButton,
                ]}
              >
                <Feather name="file-text" size={16} color="#4B5874" />
                <Text style={styles.secondaryButtonText}>Save Draft</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  isSmallMobile && styles.fullButton,
                ]}
              >
                <Image
                  source={submitIcon}
                  style={styles.submitButtonIcon}
                  resizeMode="contain"
                />
                <Text style={styles.primaryButtonText}>
                  Submit Protected Loan Request
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={[styles.rightColumn, isTablet && styles.rightColumnStacked]}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Image
                source={logoWithoutText}
                style={styles.summaryHeaderLogo}
                resizeMode="contain"
              />
              <Text style={styles.summaryHeaderTitle}>Application Summary</Text>
            </View>

            <View style={styles.summaryBlock}>
              <Text style={styles.summaryLabel}>Association</Text>
              <Text style={styles.summaryStrong}>Union des Femmes Solidaires</Text>
            </View>

            <View style={styles.summaryBlock}>
              <Text style={styles.summaryLabel}>Partner Institution</Text>
              <Text style={styles.summaryStrong}>Renaprov Finance Cameroon</Text>
            </View>

            <View style={styles.summaryInlineRow}>
              <Text style={styles.summaryInlineLabel}>Requested Loan Amount</Text>
              <Text style={styles.summaryAmount}>25,000,000 FCFA</Text>
            </View>

            <View style={styles.summaryInlineRow}>
              <Text style={styles.summaryInlineLabel}>Loan Term</Text>
              <Text style={styles.summaryInlineValue}>12 months</Text>
            </View>

            <View style={styles.summaryInlineRow}>
              <Text style={styles.summaryInlineLabel}>Repayment Frequency</Text>
              <Text style={styles.summaryInlineValue}>Monthly</Text>
            </View>

            <View style={styles.summaryInlineRow}>
              <Text style={styles.summaryInlineLabel}>Covered Members</Text>
              <Text style={styles.summaryInlineValue}>120</Text>
            </View>

            <View style={styles.selectedBundleBox}>
              <Text style={styles.selectedBundleLabel}>
                Selected Protection Bundle
              </Text>

              <View style={styles.selectedBundleInner}>
                <Image
                  source={associationLoanIcon}
                  style={styles.selectedBundleIcon}
                  resizeMode="contain"
                />
                <Text style={styles.selectedBundleText}>
                  Association Loan Protection Bundle
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.nextCard}>
            <View style={styles.nextHeader}>
              <Image
                source={whatHappensIcon}
                style={styles.summaryHeaderLogo}
                resizeMode="contain"
              />
              <Text style={styles.summaryHeaderTitle}>What happens next?</Text>
            </View>

            {[
              "Your request is submitted to Avanta",
              "Credit eligibility is reviewed",
              "Protection eligibility is assessed",
              "Approved applications move to activation",
            ].map((item, index) => (
              <View key={item} style={styles.nextStepRow}>
                <View style={styles.nextStepBadge}>
                  <Text style={styles.nextStepBadgeText}>{index + 1}</Text>
                </View>
                <Text style={styles.nextStepText}>{item}</Text>
              </View>
            ))}

            <View style={styles.noticeBox}>
              <View style={styles.noticeTopRow}>
                <Entypo name="check" size={18} color="#18A18C" />
                <Text style={styles.noticeTitle}>
                  You will be notified at each step.
                </Text>
              </View>

              <Text style={styles.noticeText}>
                Our team will contact you if any additional information is
                required.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    marginBottom: 16,
  },

  headerRowMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 10,
  },

  headerLogo: {
    width: 175,
    height: 56,
  },

  headerTextWrap: {
    flex: 1,
    justifyContent: "center",
  },

  pageTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
    color: "#1F315F",
    marginBottom: 4,
  },

  pageTitleMobile: {
    fontSize: 24,
    lineHeight: 30,
  },

  pageTitleSmall: {
    fontSize: 21,
    lineHeight: 27,
  },

  pageSubtitle: {
    fontSize: 15,
    lineHeight: 21,
    color: "#596887",
  },

  pageSubtitleSmall: {
    fontSize: 14,
    lineHeight: 20,
  },

  topCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EAF4",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },

  topCardMobile: {
    flexDirection: "column",
    alignItems: "flex-start",
  },

  topCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },

  initialCircle: {
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: "#EDE4FF",
    alignItems: "center",
    justifyContent: "center",
  },

  initialText: {
    fontSize: 25,
    fontWeight: "700",
    color: "#6548D6",
  },

  topCardTextWrap: {
    flex: 1,
  },

  topCardTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "700",
    color: "#1D2C4F",
    marginBottom: 2,
  },

  topCardTitleMobile: {
    fontSize: 19,
    lineHeight: 25,
  },

  topCardSubtitle: {
    fontSize: 14,
    color: "#55637E",
  },

  progressBadge: {
    minHeight: 42,
    borderRadius: 12,
    backgroundColor: "#FFF4EA",
    borderWidth: 1,
    borderColor: "#F3D2B5",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  badgeIcon: {
    width: 18,
    height: 18,
  },

  progressBadgeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#D46C1D",
  },

  timelineCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EAF4",
    borderRadius: 18,
    paddingTop: 20,
    paddingBottom: 22,
    paddingHorizontal: 18,
    marginBottom: 14,
    position: "relative",
  },

  timelineTrackBase: {
    position: "absolute",
    height: 4,
    borderRadius: 999,
    backgroundColor: "#D9DFEA",
  },

  timelineTrackTeal: {
    position: "absolute",
    height: 4,
    width: "15.1%",
    borderRadius: 999,
    backgroundColor: "#29ABC8",
  },

  timelineTrackBlue: {
    position: "absolute",
    left: "18.2%",
    width: "6.6%",
    height: 4,
    borderRadius: 999,
    backgroundColor: "#1F66D1",
  },

  timelineLeftMask: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    zIndex: 1,
  },

  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  stepsRowWrap: {
    flexWrap: "wrap",
    rowGap: 16,
  },

  stepItem: {
    flex: 1,
    alignItems: "center",
    maxWidth: 175,
  },

  stepItemMobile: {
    width: "30%",
    minWidth: 120,
    flexGrow: 0,
  },

  stepCircle: {
    backgroundColor: "#C8D0DF",
    borderWidth: 1,
    borderColor: "#C8D0DF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    zIndex: 2,
  },

  stepCircleDone: {
    backgroundColor: "#29ABC8",
    borderColor: "#29ABC8",
  },

  stepCircleActive: {
    backgroundColor: "#1F66D1",
    borderColor: "#1F66D1",
  },

  stepCircleText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  stepCircleTextWhite: {
    color: "#FFFFFF",
  },

  stepLabel: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    color: "#34445F",
    fontWeight: "500",
  },

  stepLabelBold: {
    fontWeight: "700",
  },

  stepLabelActive: {
    color: "#1B2F5E",
    fontWeight: "700",
  },

  contentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },

  contentRowStacked: {
    flexDirection: "column",
  },

  leftColumn: {
    flex: 1,
    gap: 14,
  },

  rightColumn: {
    width: 360,
    gap: 14,
  },

  rightColumnStacked: {
    width: "100%",
  },

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EAF4",
    borderRadius: 18,
    padding: 18,
  },

  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    marginBottom: 18,
  },

  sectionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF3FF",
    alignItems: "center",
    justifyContent: "center",
  },

  greenTint: {
    backgroundColor: "#EAF8F1",
  },

  purpleTint: {
    backgroundColor: "#F1EBFF",
  },

  confirmTint: {
    backgroundColor: "#E9FBF6",
  },

  sectionAssetIcon: {
    width: 24,
    height: 24,
  },

  sectionHeaderTextWrap: {
    flex: 1,
  },

  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
    color: "#1D2C4F",
    marginBottom: 4,
  },

  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "#5A6886",
  },

  associationTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    marginBottom: 16,
    flexWrap: "nowrap",
  },

  associationTopRowMobile: {
    flexDirection: "column",
    gap: 14,
    marginBottom: 14,
  },

  associationBottomRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },

  associationBottomRowMobile: {
    flexDirection: "column",
    gap: 14,
  },

  associationFieldName: {
    flex: 1.05,
    minWidth: 0,
  },

  associationFieldReference: {
    flex: 1.1,
    minWidth: 0,
  },

  associationFieldContactName: {
    flex: 0.78,
    minWidth: 0,
  },

  associationFieldPhone: {
    width: 350,
  },

  associationFieldEmail: {
    width: 360,
  },

  phoneText: {
    flex: 1,
  },

  fieldLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: "#334867",
    marginBottom: 8,
  },

  inputBox: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: "#D7DFEC",
    borderRadius: 12,
    backgroundColor: "#FBFCFE",
    justifyContent: "center",
    paddingHorizontal: 14,
    minWidth: 0,
  },

  inputBoxRow: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: "#D7DFEC",
    borderRadius: 12,
    backgroundColor: "#FBFCFE",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 10,
  },

inputBoxSelect: {
  minHeight: 46,
  borderWidth: 1,
  borderColor: "#D7DFEC",
  borderRadius: 12,
  backgroundColor: "#FBFCFE",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: 14,
  gap: 10,
  minWidth: 0,
},

  inputText: {
    fontSize: 15,
    lineHeight: 20,
    color: "#22355D",
    fontWeight: "600",
  },

  flag: {
    fontSize: 18,
  },

  loanFieldsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },

  loanFieldsRowMobile: {
    flexDirection: "column",
  },

  loanFieldWide: {
    flex: 1.25,
  },

  loanFieldAmount: {
    width: 230,
  },

  loanFieldNarrow: {
    width: 180,
  },

  fullWidth: {
    width: "100%",
  },

 combinedField: {
  minHeight: 46,
  borderWidth: 1,
  borderColor: "#D7DFEC",
  borderRadius: 12,
  backgroundColor: "#FBFCFE",
  flexDirection: "row",
  overflow: "hidden",
},

combinedFieldLeft: {
  flex: 1,
  justifyContent: "center",
  paddingHorizontal: 14,
},

combinedFieldRight: {
  minWidth: 110,
  borderLeftWidth: 1,
  borderLeftColor: "#D7DFEC",
  backgroundColor: "#F5F7FB",
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: 14,
  flexShrink: 0,
},

  combinedFieldRightText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#4C5A76",
  },

  bundleMainRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 18,
  },

  bundleMainRowMobile: {
    flexDirection: "column",
  },

  bundleLeftColumn: {
    flex: 1.1,
    minWidth: 0,
  },

 
bundleMainRow: {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 18,
},

bundleMainRowMobile: {
  flexDirection: "column",
},

bundleLeftColumn: {
  flex: 0.95,
  minWidth: 0,
},

bundleProtectionFieldFull: {
  width: "100%",
  marginBottom: 18,
},

bundleCountFieldUnder: {
  width: 320,
  maxWidth: "100%",
},

bundleRightColumn: {
  flex: 1.05,
  minWidth: 0,
},

bundleInfoBanner: {
  backgroundColor: "#EEF4FF",
  borderWidth: 1,
  borderColor: "#D7E5FF",
  borderRadius: 16,
  paddingHorizontal: 16,
  paddingVertical: 14,
  marginBottom: 14,
  minWidth: 0,
},

bundleInfoHeader: {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: 8,
  marginBottom: 6,
},

bundleInfoTitle: {
  flex: 1,
  fontSize: 16,
  lineHeight: 24,
  fontWeight: "700",
  color: "#2756B9",
},

bundleInfoSubtitle: {
  fontSize: 15,
  lineHeight: 22,
  color: "#465D87",
},

bundleEventsCard: {
  borderWidth: 1,
  borderColor: "#DDE6F5",
  borderRadius: 16,
  backgroundColor: "#FFFFFF",
  padding: 16,
  minWidth: 0,
},
 


  bundleRightColumn: {
    flex: 1,
    minWidth: 0,
  },

  bundleInfoBanner: {
    backgroundColor: "#EEF4FF",
    borderWidth: 1,
    borderColor: "#D7E5FF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    minWidth: 0,
  },

  bundleInfoHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 6,
  },

  inlineAssetIcon: {
    width: 20,
    height: 20,
    marginTop: 2,
  },

  bundleInfoTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "700",
    color: "#2756B9",
  },

  bundleInfoSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#465D87",
  },

  bundleEventsCard: {
    borderWidth: 1,
    borderColor: "#DDE6F5",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    padding: 16,
    minWidth: 0,
  },

  eventsTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "700",
    color: "#1D2C4F",
    marginBottom: 12,
  },

  eventsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    minWidth: 0,
  },

  eventPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#F3EEFF",
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },

  eventPillText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5746DC",
  },

  confirmationList: {
    gap: 10,
    marginBottom: 18,
  },

  confirmationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },

  confirmationCheck: {
    marginTop: 1,
  },

  confirmationText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: "#1E2F4F",
  },

  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  actionsRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
  },

  secondaryButton: {
    minHeight: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CDD6E7",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#46536F",
  },

  primaryButton: {
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: "#1F66D1",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  submitButtonIcon: {
    width: 16,
    height: 16,
  },

  primaryButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EAF4",
    borderRadius: 18,
    overflow: "hidden",
  },

  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E7EAF4",
  },

  summaryHeaderLogo: {
    width: 32,
    height: 32,
  },

  summaryHeaderTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: "#1D2C4F",
  },

  summaryBlock: {
    paddingHorizontal: 18,
    paddingTop: 16,
  },

  summaryLabel: {
    fontSize: 14,
    color: "#415170",
    marginBottom: 6,
  },

  summaryStrong: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "700",
    color: "#1F2F4D",
  },

  summaryInlineRow: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#E7EAF4",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  summaryInlineLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: "#435372",
  },

  summaryInlineValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F2F4D",
  },

  summaryAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1F66D1",
  },

  selectedBundleBox: {
    margin: 18,
    marginTop: 16,
    borderRadius: 12,
    backgroundColor: "#F2EEFF",
    padding: 14,
  },

  selectedBundleLabel: {
    fontSize: 14,
    color: "#435372",
    marginBottom: 10,
  },

  selectedBundleInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  selectedBundleIcon: {
    width: 18,
    height: 18,
  },

  selectedBundleText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#2E2C7F",
  },

  nextCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EAF4",
    borderRadius: 18,
    padding: 18,
  },

  nextHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  nextStepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  nextStepBadge: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: "#1F66D1",
    alignItems: "center",
    justifyContent: "center",
  },

  nextStepBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  nextStepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    color: "#1F2F4D",
    fontWeight: "500",
  },

  noticeBox: {
    marginTop: 6,
    borderRadius: 14,
    backgroundColor: "#EAF8F3",
    padding: 14,
  },

  noticeTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },

  noticeTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#216C5D",
  },

  noticeText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#4A6A63",
  },
});